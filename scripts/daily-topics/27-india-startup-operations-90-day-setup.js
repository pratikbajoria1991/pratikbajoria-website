module.exports = {
  title: 'India Startup Operations: A Practical 90-Day Setup Blueprint',
  category: 'Startup operations',
  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=85',
  keywords: ['startup operations India', 'startup setup checklist India', 'startup operating systems', 'DPIIT startup recognition', 'startup process automation'],
  excerpt: 'A practical operating blueprint for Indian founders: establish ownership, finance controls, hiring and customer workflows before adding tools or automations.',
  sources: [
    { title: 'MCA: SPICe+ incorporation services', url: 'https://www.mca.gov.in/content/mca/global/en/ease-of-doing-business/features.html' },
    { title: 'Startup India: Recognition and eligibility', url: 'https://www.startupindia.gov.in/content/sih/en/startupgov/startup_recognition_page.html' },
    { title: 'MCA: Incorporation services and SPICe+ forms', url: 'https://www.mca.gov.in/content/mca/global/en/help-faq/e-filing-help-kits/company-efilings/incorporation-services.html' }
  ],
  intro: [
    'A new venture can lose its first quarter to fragmented decisions: one founder owns sales, another handles finance, a spreadsheet tracks hiring, and important customer requests sit in personal inboxes. The answer is not to buy a large software stack on day one. It is to make the few recurring workflows visible, assign owners and create a reliable record of what happened.',
    'This guide is an operating framework, not legal or tax advice. Entity choice, registrations, licences and filing obligations depend on the business and jurisdiction. MCA describes SPICe+ as an integrated incorporation form with linked services, while Startup India sets separate criteria for DPIIT recognition; founders should verify current requirements for their own facts before filing [MCA SPICe+ overview][1] [Startup India recognition][2].'
  ],
  sections: [
    {
      heading: 'Days 1–30: define the operating baseline',
      paragraphs: [
        'Write down what the business sells, who the first customer is, how a sale is accepted, how delivery is completed, and what evidence confirms completion. Keep this in a short operating note that the founding team can update. A workflow is easier to improve when its start, finish, owner and exception path are explicit.',
        'Create a responsibility map for the recurring work: customer acquisition, proposals and contracting, onboarding, delivery, billing, collections, vendor payments, hiring and statutory coordination. One person may own several activities, but every activity needs a named accountable owner and a backup. Record which decisions need founder approval and which can be made within an agreed limit.',
        'For company incorporation, the Ministry of Corporate Affairs publishes SPICe+ materials and linked e-forms. Treat the official instructions as the starting point for the filing sequence, then confirm the correct entity, documents, and state-specific requirements with a qualified professional [MCA incorporation services][3]. Do not assume that every optional service or registration applies to every startup.'
      ],
      bullets: [
        'Maintain one controlled source for entity documents, contracts, policies and key credentials.',
        'Agree a weekly cash review: bank balance, expected receipts, committed payments and runway assumptions.',
        'Keep customer promises, due dates and owners in a shared system rather than private chat threads.'
      ]
    },
    {
      heading: 'Days 31–60: make customer delivery repeatable',
      paragraphs: [
        'Choose the customer journey that matters most now, usually lead-to-meeting, proposal-to-signature, or signed-order-to-delivery. Map the handoffs and define what information must be captured at each step. Use a small number of fields that people will maintain: customer, owner, next action, due date, status and the source document.',
        'Create a basic service or product delivery checklist, including acceptance criteria, customer communication, quality review and escalation. If delivery depends on founder memory, the business has a capacity constraint that software alone will not solve. A written checklist makes gaps visible and gives a new team member a way to learn.',
        'Review exceptions once a week. Look for repeated causes such as missing data, unclear scope, delayed approvals, duplicate entry or a handoff without an owner. Fix the process definition first. Then decide whether a spreadsheet, existing platform feature or automation is the lowest-risk way to remove friction.'
      ]
    },
    {
      heading: 'Days 61–90: establish control before scaling',
      paragraphs: [
        'Set a monthly close routine appropriate to the size and complexity of the venture. Reconcile bank and payment-gateway activity, review receivables and payables, match material transactions to source evidence, and record who prepared and reviewed each key schedule. A disciplined baseline helps founders understand whether growth is producing cash and margin, not only activity.',
        'Create a hiring and access checklist before adding staff or contractors. Specify who approves the role, what access is necessary, who provisions it, how work is reviewed, and how access is removed when someone leaves. Keep sensitive customer, financial and identity data limited to people and services that need it.',
        'Only automate a workflow after measuring its current volume, elapsed time, rework and error categories. Start with a reversible, narrow change. Keep a human review step for consequential decisions, and log enough evidence to investigate an exception. For an AI-enabled workflow, define what the system may read, draft or change; “AI access” should not mean unrestricted write permission.'
      ],
      bullets: [
        'Choose one baseline KPI per workflow, such as response time, overdue items or rework frequency.',
        'Record the manual fallback and the person responsible when an integration or model is unavailable.',
        'Review permissions and operating measures after material changes to tools, staff or process.'
      ]
    },
    {
      heading: 'A practical tool-selection rule',
      paragraphs: [
        'Use a shared document or spreadsheet while the workflow is small and the owner can keep it accurate. Move to a dedicated system when collaboration, permissions, audit history or volume make the lightweight approach unreliable. Add automation when inputs are sufficiently structured, the decision rules are clear and the exception path is owned.',
        'This sequence prevents tool sprawl: process first, system of record second, automation third. It also creates a useful brief for vendors because the startup can explain the task, users, data, required controls and success measure. Founders can map candidate workflows with the [free AI Opportunity Scorecard](/scorecard), request a scoped [AI Opportunity Audit](/audit), or review the [Startup Operations service page](/startup-operations).'
      ]
    }
  ],
  faq: [
    { q: 'What should an Indian startup set up first after incorporation?', a: 'Start with accountable owners, controlled entity records, a cash review, a customer tracking process and a repeatable delivery checklist. Confirm applicable registrations and filings against the venture’s specific facts with official guidance and a qualified professional.' },
    { q: 'Should a startup apply for DPIIT recognition immediately?', a: 'First check the current Startup India eligibility criteria and required evidence against the entity’s actual status. Recognition is a separate process from incorporation and is not automatic; use the official portal and verify the latest rules before applying.' },
    { q: 'When should a startup automate a process?', a: 'Automate after the process has a clear owner, stable inputs, measurable baseline, defined exception path and acceptable risk controls. Begin with a narrow and reversible workflow, then review actual outcomes before expanding.' },
    { q: 'Does a startup need enterprise software in its first 90 days?', a: 'Usually not by default. Choose the simplest tool that reliably supports the current volume, collaboration and control needs. Upgrade when concrete constraints appear, rather than buying a broad stack for hypothetical scale.' }
  ],
  related: [
    { title: 'AI Agents for Startups: A Workflow Readiness Checklist for Founders', url: '/blog/2026-12-11-ai-agents-for-startups-a-workflow-readiness-checklist-for-founders' },
    { title: 'Startup Operations', url: '/startup-operations' },
    { title: 'Free AI Opportunity Scorecard', url: '/scorecard' }
  ]
};