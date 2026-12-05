import React from "react";

interface IconProps {
  className?: string;
}

export function PastRfpIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 3.5A1.5 1.5 0 0 1 7.5 2h6.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12a1.5 1.5 0 0 1 .439 1.061V20.5A1.5 1.5 0 0 1 17.5 22h-10A1.5 1.5 0 0 1 6 20.5v-17Z"
        fill="#f59e0b"
        fillOpacity="0.16"
        stroke="#fbbf24"
        strokeWidth="1.5"
      />
      <path d="M14 2v4.5a.5.5 0 0 0 .5.5H19" stroke="#fbbf24" strokeWidth="1.5" />
      <path d="M9 11.5h6M9 15h4" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16.5" cy="16.5" r="2.5" fill="#fbbf24" />
    </svg>
  );
}

export function PoliciesShieldIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5 4.5 5.6v5.9c0 4.9 3.2 9.3 7.5 10.5 4.3-1.2 7.5-5.6 7.5-10.5V5.6L12 2.5Z"
        fill="#10b981"
        fillOpacity="0.18"
        stroke="#34d399"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m9.2 12.2 1.9 1.9 3.8-4"
        stroke="#6ee7b7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExcelWorkbookIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="7"
        y="3"
        width="14"
        height="18"
        rx="2"
        fill="#21a366"
        fillOpacity="0.22"
        stroke="#33c481"
        strokeWidth="1.4"
      />
      <path d="M13 3v18M7 9h14M7 15h14" stroke="#33c481" strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="2.5" y="6.5" width="10.5" height="11" rx="2" fill="#107c41" stroke="#6ee7b7" strokeWidth="1.2" />
      <path
        d="m5.8 9.5 4 5m0-5-4 5"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KnowledgeBaseIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#3b82f6" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="1.5" />
      <path
        d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
        stroke="#60a5fa"
        strokeWidth="1.5"
      />
      <path
        d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
        fill="#3b82f6"
        fillOpacity="0.14"
        stroke="#60a5fa"
        strokeWidth="1.5"
      />
      <circle cx="16.5" cy="12" r="1.4" fill="#93c5fd" />
    </svg>
  );
}

export function ProductDocsIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 5.5A2 2 0 0 1 5.5 3.5H11v16H5.5a2 2 0 0 0-2 2v-16Z"
        fill="#8b5cf6"
        fillOpacity="0.2"
        stroke="#a78bfa"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 5.5a2 2 0 0 0-2-2H13v16h5.5a2 2 0 0 1 2 2v-16Z"
        fill="#8b5cf6"
        fillOpacity="0.12"
        stroke="#a78bfa"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M6.5 8h2.5M6.5 11.5h2.5M15 8h2.5M15 11.5h2.5" stroke="#ddd6fe" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function AuditTrailIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="#f43f5e"
        fillOpacity="0.16"
        stroke="#fb7185"
        strokeWidth="1.5"
      />
      <path
        d="M12 7v5l3.2 2"
        stroke="#fda4af"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="6.5" r="2" fill="#fb7185" />
    </svg>
  );
}

export function ExtractAnchorIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#3b82f6" fillOpacity="0.18" stroke="#60a5fa" strokeWidth="1.5" />
      <path d="M12 6.5v3M12 14.5v3M6.5 12h3M14.5 12h3" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#60a5fa" />
    </svg>
  );
}

export function CitationRetrieveIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="4" fill="#f08a4b" fillOpacity="0.18" stroke="#f08a4b" strokeWidth="1.5" />
      <path d="M8 9.5h8M8 14h5" stroke="#fed7aa" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16.5" cy="14" r="1.7" fill="#fbbf24" />
    </svg>
  );
}

export function GapFlagIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3 2.8 19.2a1.2 1.2 0 0 0 1.04 1.8h16.32a1.2 1.2 0 0 0 1.04-1.8L12 3Z"
        fill="#f59e0b"
        fillOpacity="0.18"
        stroke="#fbbf24"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 9.5v4.5" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.1" fill="#fde68a" />
    </svg>
  );
}

export function ExcelWriteIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeWidth="1.5" />
      <path
        d="m8 12.2 2.7 2.7 5.5-5.8"
        stroke="#6ee7b7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AiHeadIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M11.5 4.2c-3.3 0-6 2.6-6 5.9 0 1.3.4 2.5 1.1 3.5l-.9 1.6a.6.6 0 0 0 .52.9H8v2.2a1.5 1.5 0 0 0 1.5 1.5h3.5"
        fill="#60a5fa"
        fillOpacity="0.16"
        stroke="#60a5fa"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 4.2h4.2M13.5 7.2h3.5M14.5 11.5h4.2M13.5 15.8h3.2"
        stroke="#93c5fd"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="17.2" cy="4.2" r="1.4" fill="#a78bfa" stroke="#ddd6fe" strokeWidth="0.9" />
      <circle cx="18.4" cy="7.2" r="1.4" fill="#60a5fa" stroke="#bfdbfe" strokeWidth="0.9" />
      <circle cx="20.1" cy="11.5" r="1.4" fill="#a78bfa" stroke="#ddd6fe" strokeWidth="0.9" />
      <circle cx="18.1" cy="15.8" r="1.4" fill="#60a5fa" stroke="#bfdbfe" strokeWidth="0.9" />
      <text
        x="8.2"
        y="13.2"
        fill="#e0e7ff"
        fontSize="5.4"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        AI
      </text>
    </svg>
  );
}
