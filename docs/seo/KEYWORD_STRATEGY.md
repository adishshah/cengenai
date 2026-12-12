# Keyword strategy & page mapping

**Data status:** no keyword-research tool (Search Console data, Google Keyword Planner, Ahrefs, Semrush…) was available, so **search volume, difficulty and CPC are all "unknown"** — none were estimated or invented. Treat priorities below as a hypothesis from search intent and fit with the business; validate with Search Console impressions (after ~4–8 weeks) and Keyword Planner (free with a Google Ads account).

Rule used: **one primary intent per URL**, so pages don't cannibalise each other. Where two phrases mean the same thing, they share a page.

Audience key: **O** = owners/directors · **Ops** = operations heads · **IT** = technical evaluators.
Conversion potential is a judgement (H/M/L) based on commercial intent, not data.

## A. Local — Surat
| Keyword | Intent | Target URL | Priority | Audience | Conv. | Notes |
|---|---|---|---|---|---|---|
| AI automation company in Surat | Commercial | `/ai-automation/` (+ home) | Primary | O | H | Title and H1 carry "Surat". |
| AI company in Surat / AI services Surat | Commercial | `/` | Secondary | O | M | Broad; home page. |
| ERPNext implementation Surat | Commercial | `/erpnext-implementation/` | Secondary | O, Ops | H | Add Surat context in body only if natural. |
| software company Surat custom | Commercial | `/custom-business-software/` | Secondary | O | M | Very competitive generic term. |
| AI automation Surat (location page) | Commercial | `/locations/ai-automation-surat/` — **planned** | Primary (future) | O | H | Build only with real local content. |

## B. Local — Gujarat
| Keyword | Intent | Target URL | Priority | Conv. |
|---|---|---|---|---|
| AI automation Gujarat | Commercial | `/locations/ai-automation-gujarat/` — **planned** | Primary (future) | H |
| ERPNext partner/consultant Gujarat | Commercial | `/erpnext-implementation/` | Secondary | M |
| AI chatbot development Gujarat/Ahmedabad | Commercial | `/ai-chatbots/` | Secondary | M |

## C. India-wide
| Keyword | Intent | Target URL | Priority | Audience | Conv. |
|---|---|---|---|---|---|
| AI automation company India | Commercial | `/ai-automation/` | Primary | O | H |
| AI agent development company India | Commercial | `/ai-agents/` | Primary | O, IT | H |
| business process automation services India | Commercial | `/business-process-automation/` | Primary | O, Ops | H |
| ERPNext implementation company India | Commercial | `/erpnext-implementation/` | Primary | O, Ops | H |
| ERPNext customization / Frappe development | Commercial | `/erpnext-implementation/` | Secondary | IT | M |

## D. International
| Keyword | Intent | Target URL | Priority | Notes |
|---|---|---|---|---|
| AI agent development company | Commercial | `/ai-agents/` | Secondary | Same page serves it; copy avoids India-only wording where possible. |
| AI voice agent development | Commercial | `/ai-voice-agents/` | Secondary | |
| ERPNext consultants / implementation partner | Commercial | `/erpnext-implementation/` | Secondary | No "official partner" claim without verification. |
No separate international pages and no hreflang (single English site; see audit #15).

## E. Service keywords (distinct intents)
| Keyword cluster | Target URL | Intent | Priority | Conv. |
|---|---|---|---|---|
| AI automation services, business automation solutions | `/ai-automation/` | Commercial (what/why) | Primary | H |
| custom AI agents, AI agents for business, business AI assistant | `/ai-agents/` | Commercial | Primary | H |
| workflow automation, business workflow automation | `/business-process-automation/` | Commercial | Primary | H |
| AI chatbot development, website AI chatbot, AI customer support chatbot | `/ai-chatbots/` | Commercial | Primary | M–H |
| AI voice agent, AI calling agent, voice automation | `/ai-voice-agents/` | Commercial | Primary | M–H |
| custom business software, internal tools | `/custom-business-software/` | Commercial | Primary | M |
| ERPNext implementation/customization/consulting | `/erpnext-implementation/` | Commercial | Primary | H |

**Cannibalisation guard:** `/ai-automation/` is the *concept/overview* page ("AI automation"); `/business-process-automation/` is the *workflow/integration* page; `/ai-agents/` is *agents specifically*. Don't add "workflow" or "agent" terms to the wrong page.

## F. Industry (pages planned, not yet built)
`/industries/manufacturing/` (ERPNext manufacturing, manufacturing automation) · `/industries/textiles/` (textile ERP, textile order management) · `/industries/solar/` (solar EPC software, solar project tracking) · `/industries/chemicals/` (chemical batch/inventory software) · `/industries/wholesale-distribution/` (distribution ERP). Intent: commercial, vertical. Conv.: M–H. Content must describe *prospective* applications only — no client claims.

## G. Informational (blog — roadmap in `SEO_CONTENT_ROADMAP.md`)
what are AI agents · AI agents vs traditional automation · what to automate first · how ERPNext helps manufacturing · ERPNext implementation guide. Intent: informational → internal links to the matching service page. Lower direct conversion, builds topical authority.

## Checking progress
After indexing: Search Console → Performance → filter by page; record impressions/clicks/position per target keyword monthly. Drop or merge pages that attract no impressions after ~3 months.
