"""
Proposal Assistant – FastAPI Application Entry Point
"""
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routers import auth, projects, jobs, answers, knowledge, editor_callback, memory, connectors, compliance

settings = get_settings()


from fastapi.responses import Response
from app.core.database import engine, Base
from app.core.storage import get_storage_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifecycle: startup and shutdown hooks."""
    # Startup
    print(f"🚀 {settings.APP_NAME} starting ({settings.ENVIRONMENT})", flush=True)
    try:
        import asyncio
        async def init_tables():
            async with engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
                for col_sql in (
                    "ALTER TABLE app_user ADD COLUMN IF NOT EXISTS consent_accepted_at TIMESTAMPTZ",
                    "ALTER TABLE app_user ADD COLUMN IF NOT EXISTS consent_version TEXT",
                ):
                    try:
                        from sqlalchemy import text
                        await conn.execute(text(col_sql))
                    except Exception:
                        pass
        await asyncio.wait_for(init_tables(), timeout=4.0)
        print("✅ Database tables verified/initialized", flush=True)
    except Exception as e:
        print(f"⚠️ Database initialization note: {e}. Ensuring trables via SQLite...", flush=True)
        try:
            from app.core.database import _build_sqlite_engine
            import app.core.database as db_mod
            db_mod.engine, db_mod.async_session_factory, _ = _build_sqlite_engine()
            db_mod.use_sqlite = True
            async with db_mod.engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
                for col_sql in (
                    "ALTER TABLE app_user ADD COLUMN consent_accepted_at TIMESTAMP",
                    "ALTER TABLE app_user ADD COLUMN consent_version TEXT",
                ):
                    try:
                        from sqlalchemy import text
                        await conn.execute(text(col_sql))
                    except Exception:
                        pass
            print("✅ Embedded SQLite tables initialized successfully", flush=True)
        except Exception as sq_err:
            print(f"⚠️ SQLite fallback note: {sq_err}", flush=True)
    yield
    # Shutdown
    print(f"🛑 {settings.APP_NAME} shutting down", flush=True)


app = FastAPI(
    title=settings.APP_NAME,
    description="AI-powered RFP proposal assistant with document upload and auto-fill",
    version="0.1.0",
    lifespan=lifespan,
)

# ─── Security Headers & Audit Error Capture Middleware ──
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    import traceback
    from fastapi.responses import JSONResponse
    from app.core.security import decode_token
    from app.models.models import AuditError
    import app.core.database as db_mod
    import uuid

    def _extract_token_ids():
        auth_header = request.headers.get("authorization", "")
        if auth_header.lower().startswith("bearer "):
            payload = decode_token(auth_header.split(" ", 1)[1].strip())
            if payload:
                try:
                    ws_id = uuid.UUID(payload["workspace_id"]) if payload.get("workspace_id") else None
                    u_id = uuid.UUID(payload["sub"]) if payload.get("sub") else None
                    return ws_id, u_id
                except Exception:
                    pass
        return None, None

    async def _record_error(status_code: int, error_code: str, message: str, trace: str | None = None):
        try:
            ws_id, u_id = _extract_token_ids()
            async with db_mod.async_session_factory() as session:
                session.add(
                    AuditError(
                        workspace_id=ws_id,
                        user_id=u_id,
                        method=request.method,
                        path=request.url.path,
                        status_code=status_code,
                        error_code=error_code,
                        message=message[:1000],
                        stack_trace=trace[:4000] if trace else None,
                    )
                )
                await session.commit()
        except Exception:
            pass

    try:
        response = await call_next(request)
    except Exception as exc:
        await _record_error(
            500,
            "UNHANDLED_EXCEPTION",
            str(exc),
            traceback.format_exc(),
        )
        response = JSONResponse(
            status_code=500,
            content={"detail": {"error": {"code": "INTERNAL_ERROR", "message": "Internal server error"}}},
        )

    if response.status_code >= 500 or response.status_code in (401, 403):
        if response.status_code != 500:
            await _record_error(
                response.status_code,
                f"HTTP_{response.status_code}",
                f"{request.method} {request.url.path} returned {response.status_code}",
            )

    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    if settings.ENVIRONMENT == "production":
        response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return response


# ─── CORS Middleware ───────────────────────────────────
_allowed_origins = [
    origin.strip()
    for origin in settings.CORS_ORIGINS.split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins,
    allow_origin_regex=r"https://.*\.northflank\.app",
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)

# ─── Routers ──────────────────────────────────────────
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(compliance.router, prefix="/api/compliance", tags=["compliance"])
app.include_router(projects.router, prefix="/api/projects", tags=["projects"])
app.include_router(jobs.router, prefix="/api", tags=["jobs"])
app.include_router(answers.router, prefix="/api/answers", tags=["answers"])
app.include_router(knowledge.router, prefix="/api/knowledge", tags=["knowledge"])
app.include_router(memory.router, prefix="/api/memory", tags=["memory"])
app.include_router(connectors.router, prefix="/api/connectors", tags=["connectors"])
app.include_router(editor_callback.router, prefix="/api/editor", tags=["editor"])


from pathlib import Path
from typing import Optional

@app.get("/api/storage/files/{file_path:path}")
async def serve_storage_file(file_path: str, filename: Optional[str] = None):
    """Fallback endpoint to serve uploaded working documents in local dev."""
    storage = get_storage_service()
    try:
        data = storage.download_file(file_path)
        dl_name = filename or Path(file_path).name
        return Response(
            content=data,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={
                "Content-Disposition": f'attachment; filename="{dl_name}"',
                "Access-Control-Expose-Headers": "Content-Disposition",
            },
        )
    except FileNotFoundError:
        return Response(status_code=404, content="File not found")


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": settings.APP_NAME}
