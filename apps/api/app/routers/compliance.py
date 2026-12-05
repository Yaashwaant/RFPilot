"""
rfpBRAIN AI– Compliance Router (SOC 2 Controls, GDPR Art. 15–20, India DPDP Act 2023)
Provides Data Subject / Data Principal rights:
- Consent recording & withdrawal
- Profile correction
- Full personal & workspace data export (JSON portability)
- Account & workspace erasure
- Grievance redressal & audit log inspection
"""
from datetime import datetime, timezone
from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.dependencies import get_current_user, get_db
from app.core.storage import get_storage_service
from app.models.models import (
    Answer,
    AppUser,
    AuditError,
    AuditEvent,
    GrievanceRequest,
    KnowledgeDoc,
    Project,
    Workspace,
)

router = APIRouter()
settings = get_settings()


class ConsentRequest(BaseModel):
    accepted: bool = True
    version: Optional[str] = None


class ProfileUpdateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)


class GrievanceCreateRequest(BaseModel):
    category: str = Field(
        default="privacy_inquiry",
        pattern="^(privacy_inquiry|data_correction|consent_withdrawal|erasure_request|security_report)$",
    )
    subject: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=4000)


class AccountDeleteRequest(BaseModel):
    confirm_email: str
    delete_workspace: bool = True


async def _log_audit(
    db: AsyncSession,
    workspace_id,
    user_id,
    action: str,
    detail: Optional[dict] = None,
):
    event = AuditEvent(
        workspace_id=workspace_id,
        user_id=user_id,
        action=action,
        detail=detail or {},
    )
    db.add(event)


@router.get("/status")
async def get_compliance_status(
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Return consent status, retention policy, grievance officer info, and recent audit events."""
    audit_stmt = (
        select(AuditEvent)
        .where(AuditEvent.workspace_id == current_user.workspace_id)
        .order_by(AuditEvent.created_at.desc())
        .limit(20)
    )
    audit_rows = (await db.execute(audit_stmt)).scalars().all()

    error_stmt = (
        select(AuditError)
        .where(AuditError.workspace_id == current_user.workspace_id)
        .order_by(AuditError.created_at.desc())
        .limit(20)
    )
    error_rows = (await db.execute(error_stmt)).scalars().all()

    return {
        "user": {
            "id": str(current_user.id),
            "email": current_user.email,
            "name": current_user.name,
            "role": current_user.role,
            "consentAcceptedAt": (
                current_user.consent_accepted_at.isoformat()
                if current_user.consent_accepted_at
                else None
            ),
            "consentVersion": current_user.consent_version,
        },
        "policy": {
            "currentConsentVersion": settings.CONSENT_POLICY_VERSION,
            "dataRetentionDays": settings.DATA_RETENTION_DAYS,
            "dpoEmail": settings.DPO_EMAIL,
            "grievanceOfficer": settings.GRIEVANCE_OFFICER_NAME,
            "frameworks": ["SOC 2 Security Controls", "EU GDPR", "India DPDP Act 2023"],
        },
        "recentAuditEvents": [
            {
                "id": ev.id,
                "action": ev.action,
                "detail": ev.detail,
                "createdAt": ev.created_at.isoformat() if ev.created_at else None,
            }
            for ev in audit_rows
        ],
        "recentAuditErrors": [
            {
                "id": err.id,
                "method": err.method,
                "path": err.path,
                "statusCode": err.status_code,
                "errorCode": err.error_code,
                "message": err.message,
                "createdAt": err.created_at.isoformat() if err.created_at else None,
            }
            for err in error_rows
        ],
    }


@router.post("/consent")
async def record_consent(
    body: ConsentRequest,
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Record explicit GDPR / DPDP consent or withdrawal."""
    now = datetime.now(timezone.utc)
    version = body.version or settings.CONSENT_POLICY_VERSION

    if body.accepted:
        current_user.consent_accepted_at = now
        current_user.consent_version = version
        action = "CONSENT_GRANTED"
    else:
        current_user.consent_accepted_at = None
        action = "CONSENT_WITHDRAWN"

    await _log_audit(
        db,
        current_user.workspace_id,
        current_user.id,
        action,
        {"version": version, "accepted": body.accepted},
    )
    await db.commit()

    return {
        "accepted": body.accepted,
        "consentVersion": version,
        "consentAcceptedAt": current_user.consent_accepted_at.isoformat()
        if current_user.consent_accepted_at
        else None,
    }


@router.patch("/profile")
async def update_profile(
    body: ProfileUpdateRequest,
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Right to Correction (GDPR Art. 16 / DPDP Sec. 12)."""
    previous_name = current_user.name
    current_user.name = body.name.strip()
    await _log_audit(
        db,
        current_user.workspace_id,
        current_user.id,
        "PROFILE_UPDATED",
        {"previous_name": previous_name, "new_name": current_user.name},
    )
    await db.commit()
    return {"id": str(current_user.id), "name": current_user.name, "email": current_user.email}


@router.get("/export")
async def export_user_data(
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Right of Access & Portability (GDPR Art. 15 & 20 / DPDP Sec. 11)."""
    ws = (
        await db.execute(select(Workspace).where(Workspace.id == current_user.workspace_id))
    ).scalars().first()
    projects = (
        await db.execute(select(Project).where(Project.workspace_id == current_user.workspace_id))
    ).scalars().all()
    answers = (
        await db.execute(select(Answer).where(Answer.workspace_id == current_user.workspace_id))
    ).scalars().all()
    kb_docs = (
        await db.execute(select(KnowledgeDoc).where(KnowledgeDoc.workspace_id == current_user.workspace_id))
    ).scalars().all()
    audits = (
        await db.execute(
            select(AuditEvent)
            .where(AuditEvent.workspace_id == current_user.workspace_id)
            .order_by(AuditEvent.created_at.desc())
            .limit(200)
        )
    ).scalars().all()

    await _log_audit(
        db,
        current_user.workspace_id,
        current_user.id,
        "DATA_EXPORTED",
        {"projects": len(projects), "answers": len(answers), "knowledge_docs": len(kb_docs)},
    )
    await db.commit()

    payload = {
        "exportedAt": datetime.now(timezone.utc).isoformat(),
        "dataPrincipal": {
            "id": str(current_user.id),
            "email": current_user.email,
            "name": current_user.name,
            "role": current_user.role,
            "consentAcceptedAt": (
                current_user.consent_accepted_at.isoformat()
                if current_user.consent_accepted_at
                else None
            ),
            "consentVersion": current_user.consent_version,
            "createdAt": current_user.created_at.isoformat() if current_user.created_at else None,
        },
        "workspace": {
            "id": str(ws.id) if ws else str(current_user.workspace_id),
            "name": ws.name if ws else None,
            "plan": ws.plan if ws else None,
        },
        "projects": [
            {
                "id": str(p.id),
                "name": p.name,
                "fileType": p.file_type,
                "status": p.status,
                "createdAt": p.created_at.isoformat() if p.created_at else None,
            }
            for p in projects
        ],
        "answers": [
            {
                "id": str(a.id),
                "projectId": str(a.project_id),
                "status": a.status,
                "confidence": a.confidence,
                "text": a.text,
                "sources": a.sources,
                "createdAt": a.created_at.isoformat() if a.created_at else None,
            }
            for a in answers
        ],
        "knowledgeDocuments": [
            {
                "id": str(k.id),
                "filename": k.filename,
                "status": k.status,
                "chunkCount": k.chunk_count,
                "createdAt": k.created_at.isoformat() if k.created_at else None,
            }
            for k in kb_docs
        ],
        "auditEvents": [
            {
                "id": e.id,
                "action": e.action,
                "detail": e.detail,
                "createdAt": e.created_at.isoformat() if e.created_at else None,
            }
            for e in audits
        ],
    }

    return JSONResponse(
        content=payload,
        headers={
            "Content-Disposition": f'attachment; filename="rfpBRAIN AI-data-export-{current_user.id}.json"'
        },
    )


@router.post("/grievance", status_code=status.HTTP_201_CREATED)
async def submit_grievance(
    body: GrievanceCreateRequest,
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Submit a DPDP Act 2023 Sec. 13 / GDPR privacy grievance or inquiry."""
    ticket = GrievanceRequest(
        workspace_id=current_user.workspace_id,
        user_id=current_user.id,
        email=current_user.email,
        category=body.category,
        subject=body.subject.strip(),
        description=body.description.strip(),
        status="OPEN",
    )
    db.add(ticket)
    await db.flush()

    await _log_audit(
        db,
        current_user.workspace_id,
        current_user.id,
        "GRIEVANCE_SUBMITTED",
        {"grievance_id": str(ticket.id), "category": body.category},
    )
    await db.commit()

    return {
        "id": str(ticket.id),
        "status": ticket.status,
        "category": ticket.category,
        "grievanceOfficerEmail": settings.DPO_EMAIL,
        "createdAt": ticket.created_at.isoformat() if ticket.created_at else None,
    }


@router.delete("/account")
async def delete_account(
    body: AccountDeleteRequest,
    current_user: Annotated[AppUser, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Right to Erasure (GDPR Art. 17 / DPDP Sec. 12). Deletes user and optionally workspace data."""
    if body.confirm_email.strip().lower() != current_user.email.strip().lower():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": {
                    "code": "CONFIRMATION_MISMATCH",
                    "message": "Confirmation email does not match your account email.",
                }
            },
        )

    workspace_id = current_user.workspace_id
    user_count = (
        await db.execute(
            select(func.count()).select_from(AppUser).where(AppUser.workspace_id == workspace_id)
        )
    ).scalar_one()

    should_delete_workspace = body.delete_workspace and (
        current_user.role == "owner" or user_count <= 1
    )

    if should_delete_workspace:
        storage = get_storage_service()
        storage.delete_prefix(str(workspace_id))

        ws = (
            await db.execute(select(Workspace).where(Workspace.id == workspace_id))
        ).scalars().first()
        if ws:
            await db.delete(ws)
    else:
        await _log_audit(
            db,
            workspace_id,
            current_user.id,
            "ACCOUNT_DELETED",
            {"user_id": str(current_user.id)},
        )
        await db.delete(current_user)

    await db.commit()
    return {
        "deleted": True,
        "workspaceDeleted": should_delete_workspace,
        "message": "Your personal data and requested workspace records have been erased.",
    }
