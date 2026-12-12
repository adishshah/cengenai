/* Content and metadata for every indexable page except the homepage.
   This file is plain data (no JSX) on purpose: the React pages, the sitemap,
   the JSON-LD builders and the build-time prerender script all read from it,
   so a page can never exist in one place and be missing from another.

   Content rules: describe services and typical applications only. No client
   names, case studies, statistics, certifications, awards or guaranteed
   outcomes — none have been verified. */

export const PAGES = [
  /* ------------------------------------------------------------------ */
  {
    slug: "ai-automation",
    path: "/ai-automation/",
    navLabel: "AI Automation",
    blurb: "Find the repetitive work in your business and automate the parts software can do reliably.",
    title: "AI Automation Company in Surat, India | Cengen AI",
    description:
      "Cengen AI is an AI automation company in Surat, Gujarat. We automate enquiries, follow-ups, documents and approvals — with human oversight built in.",
    h1: "AI Automation Services for Growing Businesses",
    eyebrow: "AI automation · Surat, India",
    serviceType: "AI automation",
    lead:
      "Cengen AI is an AI automation company based in Surat, Gujarat. We help owners and operations teams find the repetitive work in their business — enquiry handling, follow-ups, document processing, approvals, reporting — and automate the parts where software, with or without AI, can do the job reliably.",
    blocks: [
      {
        type: "split",
        label: "01 — The basics",
        title: "What AI automation actually means",
        paras: [
          "AI automation uses software — including language models, document reading and decision rules — to carry out work people currently do by hand: reading an email, classifying it, updating a record, sending a reply, escalating an exception.",
          "It sits on a spectrum. Some processes need only a rule-based workflow. Others benefit from AI because the input is unstructured: a free-text enquiry, a scanned invoice, a phone call. We choose the simplest approach that works, and we say so when AI is not needed.",
        ],
        listTitle: "Usually a good candidate",
        list: [
          "High-volume, repetitive tasks with clear steps",
          "Work that waits while someone retypes or forwards information",
          "Enquiries or documents that arrive in inconsistent formats",
          "Processes where slow or missed follow-ups cost the business money",
          "Tasks that follow rules but need judgement at the edges",
        ],
      },
      {
        type: "cards",
        label: "02 — Where it applies",
        title: "Business processes we commonly automate",
        items: [
          ["Enquiry and lead handling", "Read, classify and route incoming enquiries, draft first replies and schedule follow-ups so nothing waits on whoever is free."],
          ["Customer support", "Answer routine questions from your own approved content and hand complex cases to a person with the context attached."],
          ["Documents and data entry", "Extract fields from invoices, purchase orders and delivery notes and push them into your system for review."],
          ["Approvals and notifications", "Route requests to the right approver, send reminders and record the decision."],
          ["Reporting and reminders", "Compile recurring reports and flag overdue items automatically."],
          ["System-to-system updates", "Keep your CRM, ERP, spreadsheets and email in step without double entry."],
        ],
      },
      {
        type: "callout",
        label: "03 — Control",
        title: "Human oversight is part of the design",
        text:
          "Automation should be accountable. For customer-facing messages, financial entries or anything hard to reverse, we design approval steps, keep logs of what the system did and make it easy for a person to step in. Fully automatic actions are kept for low-risk, well-understood steps.",
        points: [
          "Approval before sensitive actions",
          "Activity logs you can review",
          "Clear escalation to a named person",
          "Review and adjustment after go-live",
        ],
      },
      {
        type: "steps",
        label: "04 — Process",
        title: "How an AI automation project runs",
        items: [
          ["Map the process", "We walk through how the work really happens today — including the workarounds — and agree what success looks like."],
          ["Choose the approach", "Rules, integrations, AI, or a mix. We recommend the simplest option that meets the need."],
          ["Build and connect", "We connect the workflow to the tools you already use, through APIs, exports or lightweight integrations."],
          ["Test with your own cases", "We test on realistic examples from your business before anything goes live."],
          ["Launch and support", "You receive documentation and training, and support can continue under a separate agreement."],
        ],
      },
    ],
    faqs: [
      ["What is AI automation?", "It is the use of software, often including AI models, to perform repetitive business tasks that people would otherwise do manually — such as sorting enquiries, entering data, sending follow-ups or preparing reports."],
      ["Is AI automation suitable for a small or medium business?", "Often yes, provided the process is repetitive enough to be worth automating. We start from a specific problem rather than a technology, and we will tell you if a simpler fix is better."],
      ["Will automation replace my staff?", "The aim is to remove repetitive tasks so people can spend time on work that needs judgement. Decisions about roles and staffing remain entirely yours, and we do not promise specific staffing or cost outcomes."],
      ["How do we get started?", "Start with a conversation about the process that is costing you the most time. After discovery we propose options, a staged timeline and clear deliverables."],
      ["Do you only work with businesses in Surat?", "We are based in Surat, Gujarat, and work with businesses across India. We also work with international teams on remote projects."],
    ],
    related: ["ai-agents", "business-process-automation", "erpnext-implementation"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ai-agents",
    path: "/ai-agents/",
    navLabel: "AI Agents",
    blurb: "Custom AI agents that use your data and tools, with guardrails and human handoff.",
    title: "AI Agent Development Company in India | Cengen AI",
    description:
      "Cengen AI builds custom AI agents for business: customer support, lead qualification, outreach and internal workflows — with guardrails and human handoff.",
    h1: "Custom AI Agents for Business Operations",
    eyebrow: "AI agent development · India",
    serviceType: "AI agent development",
    lead:
      "An AI agent is software that can understand a request, use your business data and tools, and take a defined action — or hand over to a person when it should. Cengen AI builds custom AI agents for customer support, sales follow-up and internal operations.",
    blocks: [
      {
        type: "split",
        label: "01 — Definition",
        title: "What is an AI agent, and how is it different?",
        paras: [
          "Unlike a fixed workflow, an agent can interpret an unstructured request — an email, a chat message, a call transcript — decide which step fits, and use tools such as your CRM, ERP or calendar to act on it.",
          "Unlike a general-purpose chatbot, a business agent is scoped. It knows what it may do, which data it may use and when to stop and ask a person.",
        ],
        listTitle: "What goes into an agent",
        list: [
          "Instructions and guardrails that define its job",
          "Knowledge: your documents, FAQs and product data",
          "Tools: APIs, CRM, ERP, email and calendars",
          "Memory of the conversation or case",
          "Logging, so its actions can be reviewed",
        ],
      },
      {
        type: "cards",
        label: "02 — Agent types",
        title: "Types of AI agents we build",
        items: [
          ["Customer support agents", "Answer routine questions from approved content, collect details and escalate the rest with context."],
          ["Lead qualification agents", "Ask the right first questions, capture answers in your CRM and flag serious enquiries for your sales team."],
          ["Business outreach agents", "Prepare personalised follow-ups to people who have enquired or opted in, within consent and applicable rules."],
          ["Internal workflow agents", "Prepare drafts, summarise records, check documents and chase approvals inside your own operations."],
          ["Knowledge assistants", "Let staff ask questions of your SOPs, price lists and product documents and get answers that point to the source."],
          ["Voice agents", "Handle inbound and outbound calls. See our AI voice agents page for the specifics of voice."],
        ],
      },
      {
        type: "callout",
        label: "03 — Safety",
        title: "Guardrails and human handoff",
        text:
          "An agent that acts on your behalf needs limits. We scope what each agent may read and change, require approval for sensitive actions and route unclear cases to a person with the conversation attached. We do not claim an agent will be right every time — we design for the cases where it is not.",
        points: [
          "Scoped permissions per agent",
          "Approval steps for high-impact actions",
          "Handoff with full context",
          "Logs for audit and improvement",
        ],
      },
      {
        type: "steps",
        label: "04 — Build",
        title: "How we build an agent",
        items: [
          ["Define the job", "One clear responsibility, the inputs it receives and the outcome expected."],
          ["Connect data and tools", "Give it access to only the knowledge and systems it needs."],
          ["Write the guardrails", "Rules, limits and escalation paths, agreed with you."],
          ["Test on real cases", "We run realistic scenarios, including awkward ones, before launch."],
          ["Launch with oversight", "Start with review in the loop, then relax controls where results justify it."],
        ],
      },
    ],
    faqs: [
      ["What can an AI agent do for my business?", "It can handle defined tasks such as answering routine enquiries, qualifying leads, preparing follow-ups, checking documents or updating records — and pass to a person whenever a case falls outside its scope."],
      ["How is an AI agent different from a chatbot?", "A chatbot mainly converses. An agent also uses tools and data to take actions, such as creating a record or scheduling a follow-up. Many business agents include a chat interface."],
      ["Can an agent work with our CRM or ERPNext?", "Usually, through APIs or lightweight integrations. We confirm feasibility during discovery before promising anything."],
      ["Can an AI agent make mistakes?", "Yes. That is why we use scoped permissions, approvals for sensitive actions, logging and human handoff, and why we test on your real scenarios before launch."],
      ["What data does an agent need?", "Only what its job requires — for example your FAQs, product information or customer records. We agree access up front and avoid unnecessary copies."],
    ],
    related: ["ai-chatbots", "ai-voice-agents", "ai-automation", "erpnext-implementation"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "business-process-automation",
    path: "/business-process-automation/",
    navLabel: "Business Process Automation",
    blurb: "Workflow automation across the tools you already use: approvals, documents, notifications and updates.",
    title: "Business Process Automation Services in India | Cengen AI",
    description:
      "Workflow and business process automation from Cengen AI: approvals, document processing, CRM and ERP updates and notifications, built around how you work.",
    h1: "Business Process Automation Services",
    eyebrow: "Workflow automation · Surat, India",
    serviceType: "Business process automation",
    lead:
      "Most businesses lose time not in the work itself but in the gaps between steps: waiting for approval, retyping a figure, forwarding a file, chasing a status. We design business process automation that closes those gaps and keeps work moving, including outside office hours.",
    blocks: [
      {
        type: "cards",
        label: "01 — Opportunities",
        title: "Where workflow automation usually helps",
        items: [
          ["Repetitive data entry", "Information typed once, then retyped in another system. We connect the systems so it moves on its own."],
          ["Approvals", "Purchase, discount, leave or payment approvals routed to the right person with reminders and a record."],
          ["Notifications and reminders", "Customers, suppliers and staff told what they need to know, when they need to know it."],
          ["Document processing", "Invoices, orders and forms read, checked and filed, with exceptions sent for review."],
          ["Reporting", "Recurring reports compiled from your systems instead of copied together by hand."],
          ["Cross-team handoffs", "Sales to operations, operations to accounts: each handoff triggered automatically with the right details."],
        ],
      },
      {
        type: "split",
        label: "02 — Integration",
        title: "Connected to the tools you already use",
        paras: [
          "We rarely ask a business to abandon its current software. Where tools offer APIs, webhooks or structured exports, we connect them. Where they do not, we look for a lightweight alternative and confirm feasibility during discovery.",
          "If the real problem is that records are scattered across too many places, we may recommend consolidating into a system such as ERPNext first, then automating on top of it.",
        ],
        listTitle: "Typical integration points",
        list: [
          "CRM and sales tools",
          "ERPNext and Frappe",
          "Accounting software",
          "Email and calendars",
          "Spreadsheets and databases",
          "Websites and enquiry forms",
        ],
      },
      {
        type: "steps",
        label: "03 — Method",
        title: "From manual process to automated workflow",
        items: [
          ["Map the current process", "Who does what, in which tool, and where work gets stuck."],
          ["Simplify first", "Automating a poor process only makes it faster. We remove unnecessary steps before building."],
          ["Design the workflow", "Triggers, rules, approvals — and what happens when something goes wrong."],
          ["Build, integrate and test", "Connected to your systems and tested on real examples."],
          ["Document and train", "Your team knows how it works, what it logs and who to ask."],
        ],
      },
      {
        type: "callout",
        label: "04 — Reliability",
        title: "Exceptions are designed in, not discovered later",
        text:
          "Real processes have exceptions: missing data, an approver on leave, a system that is briefly unavailable. We design for these cases up front. Failures are logged and routed to a person rather than silently dropped, so the workflow stays trustworthy.",
        points: [
          "Clear error handling and retries",
          "Alerts when a step fails",
          "Audit trail of what ran and when",
          "Manual override for a person",
        ],
      },
    ],
    faqs: [
      ["What is business process automation?", "It is the use of software to carry out repeatable steps in a business process — routing approvals, moving data between systems, sending notifications — with minimal manual effort."],
      ["Do I need to replace my current software?", "Usually not. We aim to connect what you already use. In some cases we may suggest consolidating systems, but only where it clearly helps."],
      ["Which process should we automate first?", "Typically one that is repetitive, high-volume and well understood, with a clear cost when it goes wrong. We help you pick during discovery."],
      ["Can automation include AI?", "Yes, where the input is unstructured — free-text emails, scanned documents, call transcripts. Where simple rules are enough, we use rules."],
      ["How long does a project take?", "It depends on scope. After discovery we give a staged timeline; a single workflow can be quick, while multi-system projects run in phases."],
    ],
    related: ["ai-automation", "erpnext-implementation", "custom-business-software"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "erpnext-implementation",
    path: "/erpnext-implementation/",
    navLabel: "ERPNext & Frappe",
    blurb: "ERPNext implementation, customisation and Frappe development, from discovery to support.",
    title: "ERPNext Implementation & Frappe Development | Cengen AI",
    description:
      "ERPNext implementation, customisation and Frappe development for businesses in India: discovery, configuration, data migration, training and ongoing support.",
    h1: "ERPNext Implementation and Frappe Development",
    eyebrow: "ERPNext · Frappe · Surat, India",
    serviceType: "ERPNext implementation and Frappe development",
    lead:
      "ERPNext is an open-source ERP built on the Frappe Framework. Cengen AI helps businesses implement it properly — from process discovery and configuration to custom Frappe apps, data migration, training and ongoing support.",
    blocks: [
      {
        type: "steps",
        label: "01 — Implementation",
        title: "How an ERPNext implementation runs",
        items: [
          ["Discovery and process mapping", "We learn how your business really runs — sales, purchase, stock, production, accounts — before touching the software."],
          ["Design and configuration", "We configure ERPNext to match your processes, using standard features wherever they fit."],
          ["Customisation", "Custom fields, workflows, print formats and reports, and custom Frappe apps where standard features fall short."],
          ["Data migration", "Masters and opening data moved from your current spreadsheets or software, checked with you."],
          ["Training and testing", "Your team tests on real scenarios and is trained before go-live."],
          ["Go-live and support", "Close support through the first period of use, with ongoing support available separately."],
        ],
      },
      {
        type: "cards",
        label: "02 — Scope",
        title: "Areas ERPNext can cover",
        intro:
          "ERPNext includes modules for the main functions of a business. Which ones suit you depends on how you operate; we configure what you need and leave the rest switched off.",
        items: [
          ["Selling and CRM", "Leads, quotations, sales orders and customer records."],
          ["Buying", "Supplier records, purchase requests and purchase orders."],
          ["Stock and inventory", "Items, warehouses, stock movement and valuation."],
          ["Manufacturing", "Bills of materials, work orders and production tracking."],
          ["Accounting", "Invoicing, payments and financial reporting."],
          ["Projects and operations", "Tasks, timesheets and project tracking."],
        ],
      },
      {
        type: "split",
        label: "03 — Frappe",
        title: "Custom Frappe development",
        paras: [
          "When standard ERPNext does not match a process, the Frappe Framework lets us add custom document types, workflows, reports and integrations without altering the core — which keeps future upgrades manageable.",
          "That also means ERPNext can be connected to the rest of your stack: websites, payment and messaging services, and other business systems.",
        ],
        listTitle: "Typical customisation work",
        list: [
          "Custom fields and document types",
          "Approval workflows",
          "Reports and dashboards",
          "Print formats and documents",
          "API integrations",
          "Custom Frappe apps",
        ],
      },
      {
        type: "callout",
        label: "04 — AI on top",
        title: "Adding AI to ERPNext, where it helps",
        text:
          "Once your records live in ERPNext, AI agents can read from and write to them: drafting quotations, flagging overdue items, answering internal questions. We add AI only where it helps, and keep ERPNext as the system of record.",
        points: [
          "ERPNext remains the source of truth",
          "Agents work through defined permissions",
          "Approvals for sensitive changes",
          "Full logs of agent activity",
        ],
      },
    ],
    faqs: [
      ["What is ERPNext?", "ERPNext is an open-source ERP system, built on the Frappe Framework, that covers areas such as selling, buying, stock, manufacturing and accounting in a single connected system."],
      ["Is ERPNext suitable for manufacturing businesses?", "It includes manufacturing features such as bills of materials and work orders. Whether it fits depends on your processes, which we examine during discovery."],
      ["How long does an ERPNext implementation take?", "It depends on scope and the number of modules. After discovery we give a staged timeline; full rollouts run in phases rather than all at once."],
      ["Can you migrate our existing data?", "Usually yes. Data from spreadsheets or existing software can be cleaned and imported, with the details confirmed during discovery."],
      ["Do you provide support after go-live?", "Yes. You receive documentation and training, and ongoing support and improvements can continue under a separate agreement."],
    ],
    note: "ERPNext and Frappe are trademarks of their respective owners.",
    related: ["custom-business-software", "business-process-automation", "ai-agents"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ai-chatbots",
    path: "/ai-chatbots/",
    navLabel: "AI Chatbots",
    blurb: "Website chatbots and support agents that answer from your own content and hand over to people.",
    title: "AI Chatbot Development for Business Websites | Cengen AI",
    description:
      "AI chatbots and customer support agents from Cengen AI: answers from your own content, lead capture, CRM integration and smooth handoff to your team.",
    h1: "AI Chatbots and Customer Support Agents",
    eyebrow: "AI chatbots · Surat, India",
    serviceType: "AI chatbot development",
    lead:
      "A good business chatbot answers routine questions quickly, captures serious enquiries and gets out of the way when a person is needed. Cengen AI builds AI website chatbots and customer support agents grounded in your own approved content.",
    blocks: [
      {
        type: "cards",
        label: "01 — Use cases",
        title: "What a business chatbot can handle",
        items: [
          ["Pre-sales questions", "Services, process, availability and what to expect, answered from your own material."],
          ["Support FAQs", "Routine questions answered at any hour, with the rest passed to your team."],
          ["Status queries", "Order or request status, when connected to the system that holds it."],
          ["Lead capture", "Collect contact details and the nature of the enquiry in a natural conversation."],
          ["Booking requests", "Capture meeting or appointment requests and pass them to your calendar or team."],
          ["After-hours coverage", "Acknowledge and organise enquiries outside working hours so they are ready in the morning."],
        ],
      },
      {
        type: "split",
        label: "02 — Knowledge",
        title: "Answers grounded in your own content",
        paras: [
          "A chatbot is only as good as the information behind it. We build it around your approved material — documents, FAQs, product and service pages — rather than letting it improvise.",
          "It is designed to say when it does not know and to pass the conversation on, instead of guessing.",
        ],
        listTitle: "How we keep it reliable",
        list: [
          "Approved content as the knowledge source",
          "Clear handling of out-of-scope questions",
          "Tested against your real customer questions",
          "A simple process for updating content",
        ],
      },
      {
        type: "callout",
        label: "03 — Handoff",
        title: "Human escalation, built in",
        text:
          "When the chatbot cannot resolve something, it hands over to a person with the conversation attached, so the customer does not have to repeat themselves. Handoff can go to email, your CRM or another channel your team already uses.",
        points: [
          "Escalation when confidence is low or the customer asks",
          "Conversation and contact details passed along",
          "Enquiries recorded in your CRM where connected",
          "Logs available for review",
        ],
      },
      {
        type: "steps",
        label: "04 — Delivery",
        title: "From first conversation to live chatbot",
        items: [
          ["Define scope", "What it should answer, what it must not, and when it hands over."],
          ["Prepare knowledge", "Gather and tidy the content it will rely on."],
          ["Build and connect", "Chat interface on your website, plus CRM and email connections."],
          ["Test", "Run real customer questions, including difficult ones."],
          ["Launch and refine", "Review conversations after launch and improve the gaps."],
        ],
      },
    ],
    faqs: [
      ["What is the difference between a chatbot and an AI agent?", "A chatbot mainly holds a conversation. An AI agent can also use tools to take actions. Many business solutions combine the two: a chat interface with an agent behind it."],
      ["Can the chatbot be added to our existing website?", "Usually yes. It can be embedded as a chat widget on your site; the details depend on how your website is built."],
      ["Can it pass conversations to our team?", "Yes. Handoff to a person is a core part of the design, with the conversation and contact details passed along."],
      ["Which languages does it support?", "Language support depends on the underlying model and on your content. We test the languages you need during discovery before committing."],
      ["Are customer conversations stored?", "That is a design decision we agree with you up front, including what is kept, where and for how long."],
    ],
    related: ["ai-agents", "ai-voice-agents", "business-process-automation"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ai-voice-agents",
    path: "/ai-voice-agents/",
    navLabel: "AI Voice Agents",
    blurb: "AI calling agents for inbound and outbound calls, with consent-aware design and human transfer.",
    title: "AI Voice Agents & AI Calling Agents | Cengen AI",
    description:
      "AI voice agents from Cengen AI for inbound and outbound calls: support, appointment scheduling and lead qualification, with consent and human transfer built in.",
    h1: "AI Voice Agents for Customer Calls",
    eyebrow: "AI voice calling agents · India",
    serviceType: "AI voice agent development",
    lead:
      "An AI voice agent answers or makes phone calls, holds a conversation, and records what happened. Cengen AI builds AI calling agents for customer support and business outreach — designed around consent, honesty about being automated, and a clear route to a human.",
    blocks: [
      {
        type: "cards",
        label: "01 — Use cases",
        title: "Where voice agents fit",
        items: [
          ["Inbound call handling", "Answer calls, understand the reason, collect details and route to the right person."],
          ["Outbound follow-up", "Follow up with people who have enquired or given consent, and log the outcome."],
          ["Appointment scheduling", "Book, confirm and reschedule appointments against your calendar."],
          ["Customer support calls", "Handle routine questions and escalate the rest with a summary."],
          ["Lead qualification", "Ask first-stage questions and pass qualified leads to your sales team."],
          ["Reminders and confirmations", "Call to confirm orders, visits or payments where appropriate."],
        ],
      },
      {
        type: "split",
        label: "02 — Direction",
        title: "Inbound and outbound calling",
        paras: [
          "Inbound agents answer when your team cannot — after hours, during peaks, or for routine requests — and capture details so nothing is lost.",
          "Outbound agents are suited to follow-ups with people who have a relationship with you or have agreed to be contacted. We do not build voice workflows for unsolicited bulk calling.",
        ],
        listTitle: "Every voice workflow includes",
        list: [
          "A defined scope and call script",
          "A route to transfer to a person",
          "Call summaries and logs",
          "Connection to your CRM or calendar",
        ],
      },
      {
        type: "callout",
        label: "03 — Compliance",
        title: "Consent, regulation and honesty",
        text:
          "Calling is regulated. Outbound calls and call recording are subject to consent, do-not-disturb and telemarketing rules and data-protection law, which vary by country and use. We design voice workflows around consent and clear disclosure that the caller is speaking with an automated agent, and we recommend confirming your specific obligations with a qualified adviser.",
        points: [
          "Consent-based outbound design",
          "Disclosure that the agent is automated",
          "Human transfer on request",
          "Recording and retention agreed with you",
        ],
      },
      {
        type: "cards",
        label: "04 — Realism",
        title: "Limits worth understanding",
        items: [
          ["Audio quality matters", "Noisy lines, accents and overlapping speech affect how well any voice system performs."],
          ["Not for every call", "Sensitive, complex or emotional conversations are better handled by a person."],
          ["No guaranteed accuracy", "We do not claim a specific accuracy rate. We test on your real call scenarios before launch."],
        ],
      },
    ],
    faqs: [
      ["What is an AI voice agent?", "It is software that can speak with callers in natural language, understand what they need, act on it — for example booking an appointment — and log the outcome."],
      ["Can the agent transfer a call to a person?", "Yes. A human transfer path is part of every voice workflow we design, for example when the caller asks or the agent cannot resolve the request."],
      ["Is it legal to use AI for outbound calls?", "Rules differ by country and by the type of call, and typically cover consent, do-not-disturb registries and recording. We design for consent, but you should confirm your obligations with a qualified adviser."],
      ["Which languages can it speak?", "Language support depends on the technology used and your needs. We test the languages and accents your callers use before committing."],
      ["Can it book appointments?", "Yes, when connected to a calendar or booking system, it can offer available slots and confirm a booking."],
    ],
    related: ["ai-agents", "ai-chatbots", "ai-automation"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "custom-business-software",
    path: "/custom-business-software/",
    navLabel: "Custom Business Software",
    blurb: "Internal tools, dashboards, portals and workflow applications built around one specific need.",
    title: "Custom Business Software Development | Cengen AI",
    description:
      "Cengen AI builds custom business software and internal tools in Surat: dashboards, portals, workflow apps and integrations designed around how you operate.",
    h1: "Custom Business Software and Internal Tools",
    eyebrow: "Custom software · Surat, India",
    serviceType: "Custom business software development",
    lead:
      "When no off-the-shelf product fits how your business works, a purpose-built tool can. Cengen AI designs, builds and documents custom business software and internal tools around one specific operational need — and connects them to the systems you already run.",
    blocks: [
      {
        type: "split",
        label: "01 — When to build",
        title: "When off-the-shelf software stops fitting",
        paras: [
          "Generic software suits generic processes. If your way of working is genuinely different, you end up forcing the process to match the tool, or maintaining a web of spreadsheets and workarounds.",
          "Custom software makes sense where the process is a real source of advantage or cost, and where existing products cannot be adapted cleanly.",
        ],
        listTitle: "Signs it may be time",
        list: [
          "Critical work lives in spreadsheets and chat threads",
          "Staff re-enter the same data in several tools",
          "A key process depends on one person's knowledge",
          "Reports are assembled by hand",
          "Existing software cannot model how you work",
        ],
      },
      {
        type: "cards",
        label: "02 — What we build",
        title: "Examples of business software we build",
        items: [
          ["Internal dashboards", "A single view of orders, production, enquiries or finances drawn from your data."],
          ["Workflow applications", "Request, approval and tracking tools shaped to your process."],
          ["Customer and supplier portals", "Secure places for customers or suppliers to submit, track and download."],
          ["Reporting tools", "Recurring and on-demand reports without manual compilation."],
          ["API and system integrations", "Connections between your ERP, website, CRM and other systems."],
          ["Back-office systems", "Data and records tools for operations that no off-the-shelf product covers."],
        ],
      },
      {
        type: "callout",
        label: "03 — Honest advice",
        title: "ERPNext, existing software, or custom?",
        text:
          "Not everything should be built from scratch. If ERPNext or another existing product covers most of what you need, we will say so and extend it rather than build a new system. We recommend custom software only where your process genuinely calls for it.",
        points: [
          "Extend existing software where that is enough",
          "Build custom only where it earns its place",
          "Integrate with your ERP rather than duplicate it",
          "Documentation so you are not locked in",
        ],
      },
      {
        type: "steps",
        label: "04 — Delivery",
        title: "How we build",
        items: [
          ["Understand the workflow", "We map who uses the tool, what they do and what is going wrong today."],
          ["Prototype early", "You see something real quickly and react to it before we build further."],
          ["Build in stages", "Working increments, each tested with the people who will use it."],
          ["Document and hand over", "Documentation and training so your team can run it confidently."],
          ["Support and improve", "Ongoing support and further development under a separate agreement."],
        ],
      },
    ],
    faqs: [
      ["How do I know whether I need custom software or an ERP?", "If a product such as ERPNext covers most of your needs, extending it is usually quicker and more sustainable. Custom software is for processes that existing products cannot model well. We give you a straight recommendation after discovery."],
      ["What technologies do you use?", "We choose technology to fit your team and existing systems. Our own projects commonly use React on the front end and Python or the Frappe Framework on the back end."],
      ["Can the software integrate with our existing systems?", "Usually yes, through APIs, exports or lightweight integrations. We confirm feasibility during discovery."],
      ["Who owns the software?", "Ownership and licensing terms are agreed in writing for each project before work begins."],
      ["Do you maintain the software after launch?", "Yes. You receive documentation and training, and support or improvements can continue under a separate agreement."],
    ],
    related: ["erpnext-implementation", "business-process-automation", "ai-automation"],
  },
];

export const PAGE_BY_SLUG = Object.fromEntries(PAGES.map((p) => [p.slug, p]));
export const PAGE_BY_PATH = Object.fromEntries(PAGES.map((p) => [p.path, p]));
