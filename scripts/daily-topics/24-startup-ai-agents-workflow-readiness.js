module.exports = {
  title: 'AI Agents for Startups: A Workflow Readiness Checklist for Founders',
  category: 'Startup operations',
  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=85',
  keywords: ['AI agents for startups', 'startup workflow automation', 'AI agent readiness checklist', 'AI implementation for founders', 'AI governance startup'],
  excerpt: 'A founder’s checklist for deciding whether a startup workflow is ready for an AI agent, with clear permissions, human approval, monitoring and stop rules.',
  sources: [
    { title: 'OECD Economic Outlook 2026: Adopting Artificial Intelligence', url: 'https://www.oecd.org/en/publications/oecd-economic-outlook-volume-2026-issue-2_7d1b78b8-en/full-report/adopting-artificial-intelligence-from-technological-promise-to-economic-gains_0eaa0e7c.html' },
    { title: 'NIST AI Risk Management Framework Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'NIST AI Risk Management Framework 1.0', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' }
  ],
  intro: [
    'For a startup, an AI agent is attractive because it can connect several steps that would otherwise need a person to move information between tools. That same access creates a product and operations risk: a wrong action can travel across systems before anyone notices.',
    'The useful founder question is not whether an agent can perform a task in a demo. It is whether the workflow has an accountable owner, bounded permissions, testable outcomes and a safe path for exceptions when the agent is uncertain or a connected service fails.'
  ],
  sections: [
    {
      heading: 'Choose a workflow with a defined finish line',
      paragraphs: [
        'Start with one internal workflow that happens often enough to evaluate and has a clear beginning and end. Examples include collecting support context and drafting a reply, preparing a CRM record from a discovery call, or assembling a first-pass operations report. Do not begin with “run customer success” or “manage sales”; those phrases hide many different decisions and permission levels.',
        'Draw the workflow as events, data sources, decisions, tools and outcomes. Mark every point where a person currently makes a judgement. Then identify which step is repetitive, what evidence the agent may use, and what successful completion means to the business.'
      ]
    },
    {
      heading: 'Check the data and system boundaries',
      paragraphs: [
        'Before connecting an agent, list the systems it can access, the data categories involved, the credentials used, and the records it may create or change. Separate read, draft and write permissions. Use a dedicated service identity where supported, restrict it to the required resources, and ensure credentials can be rotated or revoked.',
        'The OECD’s 2026 analysis notes that firms face practical barriers including skills, data and compute access, implementation cost, integration with existing infrastructure, data protection and uncertainty about legal obligations. These are product-readiness questions, not reasons to skip experimentation [OECD analysis][1]. Decide which data may leave your environment, what the provider retains, and who reviews vendor and legal terms before a production connection.'
      ],
      bullets: [
        'Use synthetic or redacted data while testing, where it preserves the behaviour being evaluated.',
        'Do not place secrets, payment credentials or unrestricted customer records in prompts.',
        'Define retention, deletion, logging and incident escalation before launch.',
        'Document which external services receive data and what happens if a service is unavailable.'
      ]
    },
    {
      heading: 'Keep decisions and actions proportionate to risk',
      paragraphs: [
        'An agent that drafts a response has a different risk profile from one that sends it, changes a subscription, issues a refund or updates a production record. Classify each action by impact, reversibility and the difficulty of detecting an error. Require explicit human approval for actions that are material, externally visible or hard to reverse until evidence supports a narrower exception.',
        'NIST’s AI RMF provides a practical operating structure: Govern assigns accountability, Map documents context and impacts, Measure evaluates performance and risk, and Manage prioritises response and monitoring [NIST framework core][2]. Its companion framework describes these functions as a way to organise AI risk management across the system lifecycle [NIST AI RMF][3].'
      ]
    },
    {
      heading: 'Evaluate it with cases that resemble real work',
      paragraphs: [
        'Build a small evaluation set from representative historical examples, removing or protecting personal and confidential information as appropriate. Include routine cases, incomplete inputs, contradictory records, out-of-policy requests, prompt injection attempts and tool failures. Record expected outcomes and what the agent must refuse or escalate.',
        'Measure task completion, factual or extraction accuracy where relevant, escalation quality, review time, failure recovery and cost per completed case. Test changes against the same cases so a prompt, model or integration update does not quietly reduce performance. A confident tone is not evidence of a correct action.'
      ],
      bullets: [
        'Test normal, boundary and adversarial examples.',
        'Check that citations or source records are available for important claims.',
        'Record tool calls and the identity that authorised each consequential update.',
        'Set a stop threshold and name who can disable the workflow.'
      ]
    },
    {
      heading: 'Launch in stages and make failure observable',
      paragraphs: [
        'A sensible progression is offline evaluation, internal shadow mode, limited users, then a carefully monitored release. Keep the existing process available until the replacement meets the agreed quality and reliability threshold. Assign an owner for alerts, failed jobs, credential expiry, provider changes and user feedback.',
        'Track business outcomes alongside system health. A workflow can show a high technical success rate while creating extra review work or missing customer deadlines. Review real exceptions regularly, update the evaluation set, and publish a change log so the team knows what the agent is allowed to do.',
        'Founders who need help mapping processes across teams can start with the [free AI Opportunity Scorecard](/scorecard) or request a scoped [AI Opportunity Audit](/audit). For broader startup operations planning, see the [Startup Operations page](/startup-operations).'
      ]
    }
  ],
  faq: [
    { q: 'Should an early-stage startup use AI agents in production?', a: 'Only when the workflow, data, permissions, owner and failure handling are understood. Begin with a narrow internal or draft-only use case and expand after evaluation shows it is reliable enough for the intended impact.' },
    { q: 'What should a startup test before connecting an AI agent to its CRM?', a: 'Test representative records, missing and conflicting fields, duplicate detection, permission boundaries, write behaviour, logging and rollback. Confirm the agent can escalate rather than inventing data when context is absent.' },
    { q: 'How do founders measure an AI agent?', a: 'Measure completion quality, exceptions, human review time, failure recovery, latency and cost per completed workflow, then connect those measures to a business outcome such as response time or rework.' },
    { q: 'Can an AI agent make payments or send customer commitments?', a: 'Treat those as higher-impact actions. Keep approval with an authorised person until controls, monitoring and the consequences of error are explicitly assessed and tested.' }
  ],
  related: [
    { title: 'Startup Operations', url: '/startup-operations' },
    { title: 'AI automation in India: a practical hub for business owners', url: '/ai-automation-in-india' },
    { title: 'The AI Opportunity Audit', url: '/audit' }
  ]
};
