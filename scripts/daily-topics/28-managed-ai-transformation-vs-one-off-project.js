module.exports = {
  title: 'Managed AI Transformation: When Is It Better Than a One-Off AI Project?',
  category: 'AI implementation',
  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=85',
  keywords: ['managed AI transformation', 'AI transformation consultant India', 'AI implementation for mid-market companies', 'AI managed services', 'AI governance for business'],
  excerpt: 'A plain guide for Indian business owners: what managed AI transformation means, when a one-off AI project is enough, and how to decide which one fits.',
  sources: [
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'ISO/IEC 42001:2023 Artificial intelligence management system', url: 'https://www.iso.org/standard/42001' },
    { title: 'PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' }
  ],
  intro: [
    'Most Indian companies I speak with have already tried AI in some form. A sales head uses ChatGPT for proposals, finance tested an invoice-reading tool, and someone built a WhatsApp bot that nobody now maintains. The question is rarely whether AI works. It is who owns it after the first demo, and who keeps it working when the process, the data or the model changes.',
    'That is the real difference between a one-off AI project and a managed AI transformation. A project delivers one workflow and hands it over. A managed engagement treats AI as an ongoing operating capability: a pipeline of workflows, a review rhythm, controls and a named owner on both sides. This guide explains when each model fits, so you can choose before you sign anything.'
  ],
  sections: [
    {
      heading: 'What “managed AI transformation” actually means',
      paragraphs: [
        'In a managed AI transformation, an outside team works with you over months, not weeks. The work usually moves through four stages: an audit that finds and ranks the workflows worth changing, a paid pilot on one of them, implementation into daily operations, and a monthly retainer that runs, measures and extends what was built. Each stage has its own scope and exit point, so you can stop after any of them.',
        'The managed part matters because AI systems are not “set and forget”. NIST’s AI Risk Management Framework says risk management “should be continuous, timely, and performed throughout the AI system lifecycle”, and it treats governance as a cross-cutting function rather than a one-time checklist [NIST AI RMF Core][1]. ISO/IEC 42001 takes the same view for organisations: it covers establishing, implementing, maintaining and continually improving an AI management system [ISO/IEC 42001][2]. You do not need certification to use the idea. You need someone who owns the “maintaining and improving” part.'
      ]
    },
    {
      heading: 'When a one-off AI project is enough',
      paragraphs: [
        'A single project is often the right call, and it is cheaper to start. It fits when the workflow is narrow, the inputs are stable and your team can own it after handover. Invoice data capture for one entity, a lead-routing rule in your CRM, or a first-draft generator for standard reply letters are good examples.',
        'Before you choose a project, check that you have an internal owner who will watch the outputs every week, a documented manual fallback, and a simple way to tell whether it still works, such as an error count or a turnaround time. If those three things exist, you may not need anyone on a retainer.'
      ],
      bullets: [
        'One workflow, one team, one measurable outcome.',
        'Inputs that rarely change format or source.',
        'A named internal owner with time set aside to review exceptions.',
        'No sensitive personal data, or a clear, already-approved way to handle it.'
      ]
    },
    {
      heading: 'When a managed engagement is the better choice',
      paragraphs: [
        'A managed model earns its cost when AI touches several functions, when nobody internally has time to own it, or when the work involves customer or employee data. Sales, customer support, operations and finance often share the same records. A change in one place breaks an automation in another, and someone has to notice.',
        'Data protection is the other trigger. The Digital Personal Data Protection Rules, 2025 were notified on 14 November 2025 with an eighteen-month period for phased compliance, and they expect data fiduciaries to keep reasonable security safeguards and tell affected people about breaches without delay [PIB DPDP Rules backgrounder][4]. Treat that as a reason to know exactly which AI tools see which personal data, and to review it on a schedule. This is general information, not legal advice; confirm your obligations with your own counsel.'
      ],
      bullets: [
        'Three or more workflows you want to change in the next year.',
        'No internal person who can spend a few hours a week owning AI.',
        'Customer, patient or employee data flowing through the tools.',
        'Leadership wants a monthly view of value delivered, not just a launch.'
      ]
    },
    {
      heading: 'What a good managed engagement includes every month',
      paragraphs: [
        'Ask for a written monthly scope, not a vague promise of “support”. At minimum, it should cover monitoring of the live workflows, a review of exceptions and errors, small changes as your process changes, and a short report showing what the AI did, what people corrected and what it saved. A good partner also keeps a backlog of the next workflows, ranked by value and risk, so the engagement keeps moving.',
        'Insist on controls you can see. India’s AI Governance Guidelines, unveiled by MeitY on 5 November 2025, put human-centricity and “Do No Harm” at the centre and call for transparent and accountable deployment [MeitY AI Governance Guidelines][3]. In practice that means a list of every AI workflow, what data it reads, what it is allowed to change, who reviews its output, and how to switch it off. If a vendor cannot give you that list, the engagement is not managed in any useful sense.'
      ],
      bullets: [
        'A live register of AI workflows, data access and owners.',
        'Human review points for decisions that affect money, customers or staff.',
        'A monthly value report against the baseline measured before go-live.',
        'An exit plan: documentation and access you keep if the contract ends.'
      ]
    },
    {
      heading: 'How to decide in one meeting',
      paragraphs: [
        'List the workflows you want AI to help with, then mark each one on three questions: does it cross teams, does it touch personal data, and does anyone internal have time to own it. If most answers point to a single, contained workflow with an owner, start with a project. If most cross teams or involve personal data with no owner, plan for a managed engagement, but still begin with a short audit and one pilot so you see results before committing to a retainer.',
        'You can rank your own workflows with the [free AI Opportunity Scorecard](/scorecard). If you want an outside view, the [AI Opportunity Audit](/audit) is the first stage of the path described above, and the [guide to starting AI implementation](/how-to-start-ai-implementation) explains how to choose the first workflow.'
      ]
    }
  ],
  faq: [
    { q: 'What is managed AI transformation?', a: 'It is an ongoing engagement where an outside team helps a company find, build, run and improve AI workflows over months, with monthly monitoring, change handling, reporting and a backlog of next workflows, rather than delivering one project and leaving.' },
    { q: 'Is managed AI transformation only for large companies?', a: 'No. It suits mid-market companies and growing MSMEs that want AI in several functions but have no internal AI owner. A very small business with one simple workflow is usually better served by a single project.' },
    { q: 'How long should a company commit to a managed AI engagement?', a: 'Start with a short audit and one pilot, then decide. Commit to a retainer only after the pilot shows measurable results against a baseline, and make sure the contract gives you documentation and access if you leave.' },
    { q: 'Does managed AI transformation help with data protection compliance?', a: 'It can help by keeping a register of which tools see which personal data and by reviewing controls on a schedule, but it does not replace legal advice. Confirm your obligations under the DPDP Act and Rules with qualified counsel.' }
  ],
  related: [
    { title: 'AI Workflow Automation Across Business Functions: A Practical Selection Framework', url: '/blog/2026-12-10-ai-workflow-automation-across-business-functions-a-practical-selection-framework' },
    { title: 'AI Automation Agency vs Consultant in India: How to Choose', url: '/blog/2026-10-28-ai-automation-agency-vs-consultant-in-india-how-to-choose' },
    { title: 'AI Opportunity Audit', url: '/audit' }
  ]
};
