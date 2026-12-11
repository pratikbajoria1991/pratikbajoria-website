module.exports = {
  title: 'AI Automation for Small Businesses: Five Workflows to Assess First',
  category: 'MSME operations',
  image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=85',
  keywords: ['AI automation for small business', 'small business workflow automation India', 'MSME AI use cases', 'business process automation', 'AI implementation checklist'],
  excerpt: 'A practical guide to choosing a small-business workflow for AI automation, measuring the baseline, setting human review and deciding whether to scale.',
  sources: [
    { title: 'OECD, Empowering SMEs in the Age of AI: 2026 D4SME Survey', url: 'https://www.oecd.org/en/publications/empowering-smes-in-the-age-of-ai_bf5a9816-en.html' },
    { title: 'OECD SME AI Readiness Tool', url: 'https://sme.oecd.ai/' },
    { title: 'NIST AI Risk Management Framework Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' }
  ],
  intro: [
    'Small businesses do not need an AI strategy deck to begin. They need one recurring workflow that consumes staff attention, has clear inputs and outputs, and can be checked before a mistake reaches a customer or the ledger.',
    'Recent discussions among small-business owners repeatedly return to the same practical question: which task still works after the novelty wears off? That is useful market listening, not proof of ROI. The answer should come from your own workflow records and operating measures.'
  ],
  sections: [
    {
      heading: 'Start with repeat work, not the most impressive demo',
      paragraphs: [
        'The OECD’s 2026 D4SME survey describes SME AI adoption and the unevenness of deeper integration; it is based on a non-representative sample of more than 2,000 SMEs in 12 OECD countries, so do not treat its percentages as an India-wide estimate. Its useful lesson for an operator is to assess where AI is actually embedded in the work, not just whether somebody has tried a public tool [OECD’s survey][1].',
        'Write down repeated tasks for two weeks before selecting software. Record how often each task happens, who touches it, how long it takes, what information is needed, what exceptions occur, and what a wrong output would cost. This basic log makes a vague complaint such as “our admin is slow” into a workflow you can assess.'
      ],
      bullets: [
        'Lead intake: capture a request, check required fields, route it to an owner, and prepare a response draft.',
        'Customer service: classify routine questions and retrieve approved answers, with uncertain or sensitive cases routed to a person.',
        'Document handling: extract fields from invoices, applications or forms, then match them to source records for review.',
        'Order and service operations: send status updates from confirmed system events and flag missing information.',
        'Internal reporting: assemble recurring operational data and explain changes for a manager to validate.'
      ]
    },
    {
      heading: 'Score each candidate against value, feasibility and downside',
      paragraphs: [
        'Use a simple scorecard rather than choosing the process that sounds most innovative. Rate frequency and current effort, the cost of delay or rework, how consistent the inputs are, whether a person can review the result, and whether the existing systems can connect safely. The OECD SME AI Readiness Tool is a useful prompt for examining digital maturity, skills and how AI is currently used [OECD readiness tool][2].',
        'Do not score benefits in isolation. A workflow that saves a few minutes but introduces a hard-to-detect error may be a poor candidate. A good first use case has a measurable baseline, a limited blast radius, a named business owner and a clear way to stop or roll back the automation.'
      ]
    },
    {
      heading: 'Keep the first release narrow and reviewable',
      paragraphs: [
        'Map the actual hand-offs before building: the event that starts the process, the source of truth, the decisions, the systems updated, and the exceptions. Fix unnecessary rework in the process first. Automating a broken approval chain often makes the broken chain run faster.',
        'For a first release, let the system prepare or classify work while a person approves consequential actions. Use an allow-list for permitted tools and records, limit access to the minimum required, record what the system read and changed, and make failures visible to an owner. NIST’s AI Risk Management Framework organises risk work around Govern, Map, Measure and Manage; those functions are a practical structure for assigning accountability and monitoring a deployment [NIST AI RMF Core][3].'
      ],
      bullets: [
        'Begin in draft or recommendation mode for customer, financial or compliance actions.',
        'Show the reviewer the source record and the reason for a suggested action.',
        'Route low-confidence, missing-data and out-of-policy cases to a human queue.',
        'Keep a manual fallback and test it before switching traffic.'
      ]
    },
    {
      heading: 'Measure the workflow, not the number of AI calls',
      paragraphs: [
        'Agree the baseline and success measure before launch. Depending on the process, track staff minutes per completed case, end-to-end turnaround, rework, error types, exception rate, customer response time or missed hand-offs. Also record the review time the automation creates. “Tasks processed” is a system count; it does not show whether the business got a better result.',
        'Compare like with like over a sensible operating period. Separate the effect of seasonality, staffing changes or a policy update from the effect of automation. If the workflow volume is small, report the actual counts and avoid implying statistical certainty.'
      ]
    },
    {
      heading: 'Scale only after the owner can explain what changed',
      paragraphs: [
        'At the end of the trial, the owner should be able to explain what the workflow does, what it cannot do, which exceptions remain with people, how quality is checked, and what the measured result was against the baseline. If those answers are unclear, improve the process or keep the system in assistive mode.',
        'A useful sequence is map, baseline, redesign, controlled release, review, and only then expansion to another team or workflow. The free [AI Opportunity Scorecard](/scorecard) can help shortlist processes; the [AI Opportunity Audit](/audit) is the structured next step when the business needs a prioritised roadmap.'
      ]
    }
  ],
  faq: [
    { q: 'What should a small business automate with AI first?', a: 'Start with a frequent, bounded workflow such as lead intake, routine support triage, document extraction or recurring reporting. Confirm the inputs, owner, baseline, exceptions and human review before selecting a tool.' },
    { q: 'Does every automation need generative AI?', a: 'No. Rules, forms and integrations are often more predictable for structured tasks. Use a language model only where interpreting or producing language adds value, and keep deterministic checks around it.' },
    { q: 'How can an MSME measure AI automation ROI?', a: 'Compare the pre-launch baseline with later results using measures such as staff effort, turnaround, rework and error rates. Include review and maintenance effort, and do not treat activity counts as financial return.' },
    { q: 'Can AI send messages or approve payments without a person?', a: 'Those actions need risk-based controls. Start with drafts or recommendations, require approval for material or irreversible actions, log the decision, and define a rollback or escalation path.' }
  ],
  related: [
    { title: 'AI automation in India: a practical hub for business owners', url: '/ai-automation-in-india' },
    { title: 'Find the right workflow to automate', url: '/scorecard' },
    { title: 'The AI Opportunity Audit', url: '/audit' }
  ]
};
