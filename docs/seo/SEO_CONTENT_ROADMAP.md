# Content roadmap (blog) — nothing published

The blog (`/blog/`) is **not built yet**. This is the editorial plan. Publish one genuinely useful article at a time (suggested: 1–2 per month), written by someone who knows the subject, not mass-produced. Every article needs: author, publication date, accurate "updated" date only when really updated, one clear conversion path.

**Standing rules:** no invented statistics, client names, case studies or ROI figures. Hypothetical examples must be labelled as such. Target reader: business owners and operations heads, not students.

| # | Working title | Intent | Primary keyword | Secondary keywords | Audience | Conversion goal | Link to (service pages) |
|---|---|---|---|---|---|---|---|
| 1 | What Are AI Agents and How Can Businesses Use Them? | Informational | AI agents for business | what is an AI agent, AI agent examples | O | → `/ai-agents/` enquiry | ai-agents, ai-chatbots, ai-voice-agents |
| 2 | AI Automation for Small and Medium Businesses | Informational/commercial | AI automation for small business | SME automation, affordable automation | O | → `/ai-automation/` | ai-automation, business-process-automation |
| 3 | AI Agents vs Traditional Automation | Informational | AI agents vs RPA/automation | rule-based vs AI automation | O, IT | → `/ai-agents/` | ai-agents, business-process-automation |
| 4 | How to Automate Lead Generation Using AI | Informational/commercial | automate lead generation AI | lead qualification AI, follow-up automation | O (sales) | → `/ai-agents/`, `/ai-chatbots/` | ai-agents, ai-chatbots |
| 5 | AI Voice Agents for Customer Support | Informational | AI voice agent customer support | AI calling agent, voice automation | O, Ops | → `/ai-voice-agents/` | ai-voice-agents (include consent/regulation caveats) |
| 6 | How ERPNext Helps Manufacturing Businesses | Informational | ERPNext for manufacturing | ERPNext BOM, work orders | O, Ops | → `/erpnext-implementation/` | erpnext-implementation, (future) industries/manufacturing |
| 7 | ERPNext Implementation: A Practical Business Guide | Informational/commercial | ERPNext implementation guide | ERPNext implementation steps, data migration | O, Ops | → `/erpnext-implementation/` | erpnext-implementation, custom-business-software |
| 8 | How to Automate Manufacturing Workflows | Informational | manufacturing workflow automation | production reporting automation | Ops | → `/business-process-automation/` | business-process-automation, erpnext-implementation |
| 9 | AI Automation for Solar EPC Companies | Informational | solar EPC automation | solar lead management, project tracking | O | → future solar page | ai-automation, erpnext-implementation |
| 10 | Automating Business Operations in Textile Companies | Informational | textile business automation | textile ERP, order management | O | → future textiles page | business-process-automation, erpnext-implementation |
| 11 | How to Connect AI Agents with ERPNext | Informational/technical | AI agents ERPNext | ERPNext API, Frappe integration | IT | → `/erpnext-implementation/` | ai-agents, erpnext-implementation |
| 12 | What Should Businesses Automate First? | Informational | what to automate first | process automation priorities | O | → `/ai-automation/` | ai-automation, business-process-automation |

## Suggested order and why
Start with **#12, #1, #7, #6**: they match the questions an owner asks *before* hiring, link directly to the highest-intent service pages, and don't need industry-specific proof. #9 and #10 should wait until you can write from real process knowledge of those industries.

## Outline template (use for each)
1. Plain-language answer in the first paragraph (what/why). 2. The problem in a real business setting (labelled hypothetical if invented). 3. Options and trade-offs, including when *not* to use AI. 4. A practical first step or checklist. 5. Risks/limits. 6. FAQ (3–5, answers visible on page). 7. CTA to the relevant service page.

## Technical requirements for the blog (to build later)
Route `/blog/` + `/blog/<slug>/`, prerendered like service pages (the prerender script takes any route list); Article JSON-LD (headline, author, datePublished, dateModified, image); breadcrumb; related articles; sitemap entries with *real* `lastmod` only.
