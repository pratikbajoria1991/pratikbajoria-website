module.exports = {
  title: 'AI Customer Support Automation for Indian E-Commerce: A Human-Review Playbook',
  category: 'Customer operations',
  image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85',
  keywords: ['AI customer support automation India', 'ecommerce customer service workflow', 'AI support triage', 'customer complaint escalation', 'human review AI support'],
  excerpt: 'Design an AI-assisted e-commerce support workflow for order questions, returns and complaints, with approved answers, privacy checks and clear human escalation.',
  sources: [
    { title: 'NIST AI Risk Management Framework Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'Digital Personal Data Protection Act, 2023', url: 'https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf' },
    { title: 'Consumer Protection (E-Commerce) Rules, 2020', url: 'https://consumeraffairs.nic.in/sites/default/files/E%20commerce%20rules.pdf' }
  ],
  intro: [
    'Customer support automation is most useful when it shortens the path from a customer question to the right context and owner. A language model can classify a message, retrieve an approved policy and draft a response; it cannot make an ambiguous refund decision fair merely by writing confidently.',
    'For an Indian online seller, the practical design question is which interactions can be safely assisted, which require a person, and what evidence should be visible to the reviewer. Treat the workflow as an operating process with measurable service standards, privacy boundaries and a reliable fallback.'
  ],
  sections: [
    {
      heading: 'Separate routine questions from consequential decisions',
      paragraphs: [
        'Start by reviewing a sample of real support conversations and grouping them by customer intent: order status, product details, delivery issue, return request, refund, damaged item, payment concern or complaint. Record the source of truth for each answer. Order status should come from the order system, while return eligibility should come from the current approved policy, not an old model response.',
        'Create a decision table that names the permitted answer, required evidence, owner and escalation path for each group. Routine questions may be eligible for a suggested reply. A complaint, suspected fraud, unusual refund, safety issue or unclear policy should move to a trained person. The E-Commerce Rules include consumer grievance provisions; sellers should confirm which requirements apply to their role and operating model rather than treating a chatbot as a substitute for a grievance process [Consumer Protection E-Commerce Rules][3].'
      ]
    },
    {
      heading: 'Build a trustworthy retrieval and drafting path',
      paragraphs: [
        'A useful first version reads only approved sources: the order record, shipping events, current catalogue and version-controlled support policies. It should show the reviewer which record and policy informed a draft. If the order is missing, two systems disagree or the policy does not cover the request, the system should state that it cannot answer and create a case for review.',
        'Keep drafting separate from sending. A support agent should be able to edit, reject or escalate a suggested message, and the system should record the final action. Do not let a generated response invent delivery dates, confirm a refund that has not been approved or promise an exception that the seller cannot honour. NIST’s AI RMF Core gives teams a structure for assigning oversight, mapping context, measuring performance and managing identified risks [NIST AI RMF Core][1].'
      ]
    },
    {
      heading: 'Set privacy and access boundaries before connecting channels',
      paragraphs: [
        'Map what customer data enters from email, chat, social messages and commerce systems. Use only the fields needed to resolve the case, restrict access by role, define retention and deletion rules, and avoid copying full conversations into tools that do not need them. Redact payment credentials and other sensitive content from prompts, logs and evaluation examples.',
        'India’s Digital Personal Data Protection Act, 2023 is the primary statutory text, while commencement and implementation details can depend on government notifications and rules. Before launch, have the responsible legal or privacy owner check the current applicable provisions, notices, vendor terms and operational obligations for the business [DPDP Act, 2023][2]. The workflow should be configurable if retention, consent or processor arrangements change.'
      ]
    },
    {
      heading: 'Define the human hand-off and service recovery',
      paragraphs: [
        'Every escalation needs a reason, a priority, the conversation history, relevant order evidence, the next owner and a response target. Make it easy for a customer to reach a person. If an integration fails or confidence is low, retain the case in the existing support queue instead of silently closing it. Never make a customer repeat information already captured in the ticket.',
        'Write stop rules for duplicate messages, active disputes, suspected account takeover and cases where a customer asks for a human. Test that these rules override the routine automation. Keep a manual process available during outages and make the person responsible for monitoring failed jobs clear to the team.'
      ]
    },
    {
      heading: 'Pilot with operational measures, then decide whether to expand',
      paragraphs: [
        'Before launch, capture a baseline for first response time, time to resolution, cases reopened, escalation volume, policy exceptions, customer satisfaction where reliably measured, and staff review minutes. Report the actual case counts and period. A faster acknowledgement is not proof that a customer issue was resolved, and a high automation rate is not a business outcome by itself.',
        'Run the first release in suggestion-only mode for one queue. Review a balanced sample of normal and difficult cases, compare suggested replies with approved answers, and log unsupported claims, missed escalations and extra review time. Expand only when the service owner accepts the evidence and has a monitoring and rollback plan. The free [AI Opportunity Scorecard](/scorecard) can help assess whether support triage is a suitable workflow to automate.'
      ]
    }
  ],
  faq: [
    { q: 'Can AI handle e-commerce customer support without human agents?', a: 'It can assist with bounded, routine questions when it uses current source records and approved policies. Complaints, exceptions, refunds and unclear cases need an accountable human route.' },
    { q: 'What should an AI support assistant be allowed to access?', a: 'Limit access to the order, delivery and policy information required for the task. Restrict permissions by role, protect credentials, document data flows and review retention with the responsible privacy owner.' },
    { q: 'How do I measure customer support automation?', a: 'Track response and resolution time, reopened cases, escalations, policy errors, review effort and customer feedback. Compare a defined baseline and report case volume and measurement period.' },
    { q: 'Should the AI send refund or complaint responses automatically?', a: 'Start with a draft for authorised staff to review. Keep approval with a person for refunds, disputes, sensitive complaints and commitments until the business has validated controls and exception handling.' }
  ],
  related: [
    { title: 'AI automation in India: a practical hub for business owners', url: '/ai-automation-in-india' },
    { title: 'Find the right workflow to automate', url: '/scorecard' },
    { title: 'The AI Opportunity Audit', url: '/audit' }
  ]
};