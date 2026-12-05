export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "excel-security-questionnaire-automation-without-breaking-formulas",
    title:
      "How to Automate Excel Security Questionnaires Without Breaking Formulas",
    description:
      "Why traditional CSV/JSON parsers corrupt enterprise SIG and CAIQ workbooks, and how in-situ spreadsheet drafting preserves formulas, merges, and formatting.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-05",
    readingTime: "5 min read",
    category: "Security Questionnaires",
    keywords: [
      "Excel security questionnaire automation",
      "SIG questionnaire AI",
      "CAIQ spreadsheet",
      "preserve Excel formulas",
    ],
    sections: [
      {
        heading: "Why enterprise questionnaires still arrive as .xlsx",
        paragraphs: [
          "Procurement and infosec teams rely on multi-tab Excel workbooks (SIG, CAIQ, and custom vendor risk assessments) because they include conditional scoring formulas, data-validation dropdowns, and merged section headers.",
          "When an AI tool strips an .xlsx file down to plain text or CSV and rebuilds it from scratch, conditional rules, cell styles, and cross-sheet formulas break—forcing pre-sales engineers to spend hours repairing the deliverable before submission.",
        ],
      },
      {
        heading: "In-situ cell drafting vs. export-and-pray",
        paragraphs: [
          "rfpBRAIN AI takes a different approach: answers are written directly into the live spreadsheet editor cell-by-cell, keeping the original workbook structure intact.",
        ],
        bullets: [
          "Merged cell ranges and column widths remain untouched.",
          "Scoring formulas and validation dropdowns stay functional.",
          "Every drafted cell carries an inline audit trail and source citation.",
          "SMEs can accept, edit, or undo any cell without touching surrounding rows.",
        ],
      },
    ],
  },
  {
    slug: "why-rag-for-rfps-must-flag-gaps-instead-of-guessing",
    title: "Why AI for RFPs Must Flag Gaps (NO_SOURCE) Instead of Guessing",
    description:
      "One fabricated compliance claim can disqualify a bid. Learn how threshold-gated retrieval and NO_SOURCE gap flags protect buyer trust.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-05",
    readingTime: "4 min read",
    category: "AI Architecture",
    keywords: [
      "RFP AI hallucination",
      "NO_SOURCE guardrail",
      "grounded RFP drafting",
      "cited proposal answers",
    ],
    sections: [
      {
        heading: "The real cost of a confident hallucination",
        paragraphs: [
          "In government RFPs and enterprise security reviews, a plausible-sounding but false claim—such as asserting a certification your firm does not hold—is worse than leaving a cell blank. It creates legal exposure and damages buyer trust.",
        ],
      },
      {
        heading: "How threshold-gated retrieval works in rfpBRAIN AI",
        paragraphs: [
          "Before drafting an answer, rfpBRAIN AI searches your workspace memory layer using both semantic embeddings and exact keyword matching (so ISO controls, SKUs, and compliance IDs are never missed).",
        ],
        bullets: [
          "If retrieved passages meet the relevance threshold, rfpBRAIN AI drafts a concise answer with page-level source citations.",
          "If your record lacks supporting evidence, rfpBRAIN AI triggers a NO_SOURCE gap flag instead of inventing capability.",
          "Subject-matter experts review only the flagged gaps rather than rereading every row.",
        ],
      },
    ],
  },
  {
    slug: "state-and-local-government-rfp-compliance-checklist",
    title:
      "State & Local Government RFP Compliance Checklist: Pass/Fail Gates Explained",
    description:
      "A practical checklist for bid managers handling municipal RFPs, ITBs, RFQs, and short-fuse disaster-recovery solicitations.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-05",
    readingTime: "6 min read",
    category: "Gov & Public Sector",
    keywords: [
      "state and local RFP checklist",
      "FEMA CDBG-DR RFP",
      "RFP compliance matrix",
      "pass fail gates",
    ],
    sections: [
      {
        heading: "Mandatory requirements vs. scored criteria",
        paragraphs: [
          "Most public-sector solicitations fail proposals on administrative pass/fail gates long before technical scoring begins. Extracting every 'shall' and 'must' statement into a traceable checklist is the highest-leverage first step.",
        ],
        bullets: [
          "Verify submission format, page limits, and required affidavits.",
          "Map every mandatory requirement to an owner and source document.",
          "Cross-check past performance dates, contract values, and agency references.",
          "Confirm addenda and Q&A updates are reflected in the final compliance matrix.",
        ],
      },
    ],
  },
  {
    slug: "dpdp-gdpr-soc2-for-ai-proposal-tools",
    title:
      "Evaluating AI Proposal Tools for SOC 2 Controls, GDPR, and India's DPDP Act",
    description:
      "What security and legal teams should verify before uploading past proposals and security policies into an AI RFP workspace.",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingTime: "5 min read",
    category: "Security & Compliance",
    keywords: [
      "DPDP Act 2023 AI compliance",
      "GDPR RFP software",
      "SOC 2 AI proposal tool",
      "tenant isolation",
    ],
    sections: [
      {
        heading: "Four non-negotiable controls for proposal data",
        paragraphs: [
          "Your past proposals and security policies contain sensitive pricing, architecture, and customer references. Any AI workspace handling them should enforce verifiable tenant isolation and data-subject rights.",
        ],
        bullets: [
          "Workspace-level partitioning across database rows, vector chunks, and file storage.",
          "Explicit consent recording and zero pooling of customer data for public model training.",
          "Self-service JSON data export (GDPR Art. 15/20 & DPDP Sec. 11) and permanent erasure (GDPR Art. 17 & DPDP Sec. 12).",
          "Immutable audit logs and grievance redressal workflows (DPDP Sec. 13).",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
