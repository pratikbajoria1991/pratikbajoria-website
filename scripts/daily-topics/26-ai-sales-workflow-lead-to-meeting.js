module.exports = {
  title: 'AI Sales Workflow Automation: A Practical Lead-to-Meeting Operating Guide',
  category: 'Sales operations',
  image: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=1200&q=85',
  keywords: ['AI sales automation India', 'sales workflow automation', 'AI lead qualification workflow', 'CRM lead routing automation', 'AI sales follow up controls'],
  excerpt: 'Map an AI-assisted sales workflow from enquiry to meeting with clean CRM data, transparent qualification, approved follow-up and human ownership.',
  sources: [
    { title: 'NIST AI Risk Management Framework Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'Digital Personal Data Protection Act, 2023', url: 'https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf' },
    { title: 'OECD, AI adoption by small and medium-sized enterprises', url: 'https://www.oecd.org/en/topics/sub-issues/ai-adoption-by-small-and-medium-sized-enterprises.html' }
  ],
  intro: [
    'Sales teams often lose momentum between an inbound enquiry, a first response and a correctly updated CRM record. AI can help classify an enquiry, summarise the context and prepare a follow-up, but the workflow still needs clear ownership and a reliable source for every customer-facing claim.',
    'A sensible sales automation project improves hand-offs without turning a score into an unsupported judgement about a person or company. Begin with one channel and one stage, define what a qualified hand-off means for your own sales process, and measure whether representatives spend less time correcting records or chasing missing context.'
  ],
  sections: [
    {
      heading: 'Map the path from enquiry to a human-owned next step',
      paragraphs: [
        'Draw the current process from form, email or referral through acknowledgement, qualification, assignment, meeting and CRM update. Mark each data field, decision, system and person involved. Include cases that do not fit the standard route, such as an existing customer, a partner referral, a duplicate enquiry or a request that needs support rather than sales.',
        'For each stage, define a named owner and a completion condition. An enquiry is not “handled” merely because an automated acknowledgement went out. A useful hand-off contains the original request, source channel, verified contact details, missing information and the next action for the representative.'
      ]
    },
    {
      heading: 'Use transparent qualification rules and preserve uncertainty',
      paragraphs: [
        'Write down the qualification signals the sales team already uses, such as stated need, product fit, region served, timing or an explicit budget range. Distinguish customer-provided facts from model-generated summaries. If information is absent, record “unknown” and ask a relevant question rather than filling the gap with a guess.',
        'An AI score should help prioritise a queue, not silently reject a lead or determine access to an opportunity. Check whether the fields used are appropriate, whether the score behaves differently across sources, and whether sales representatives can correct it. OECD material on SME AI adoption highlights that adoption depends on more than access to tools; data, skills and integration with existing processes matter too [OECD SME AI adoption][3].'
      ]
    },
    {
      heading: 'Keep CRM updates reviewable and customer data bounded',
      paragraphs: [
        'Start with low-risk updates: normalise a company name, identify a possible duplicate, summarise the request and suggest an owner. Show source text beside extracted fields. Require a representative to approve uncertain values, changes to account ownership and any update that could materially affect a customer relationship.',
        'Inventory the personal data collected in forms and messages, why the business needs each field, where it is stored and which vendors receive it. The Digital Personal Data Protection Act, 2023 is the statutory text; confirm current commencement, rules and business-specific obligations with the accountable privacy or legal owner before deployment [DPDP Act, 2023][2]. Restrict access, set retention rules and give the workflow a clear deletion or correction path.'
      ]
    },
    {
      heading: 'Make follow-up useful, consent-aware and easy to stop',
      paragraphs: [
        'A follow-up draft should refer to the actual enquiry and offer one clear next step. Use approved templates and ensure the representative can edit or discard the draft. Avoid sending a sequence merely because a timer expired: stop when a person replies, opts out, the lead is disqualified, the contact is incorrect or an employee takes ownership.',
        'Record the message channel, approval, send time and resulting status in the CRM. Keep channel permissions and applicable communication requirements under review; the workflow should not infer permission from a scraped address or an old interaction. Give staff an immediate pause control and a manual route for urgent or sensitive requests.'
      ]
    },
    {
      heading: 'Pilot for quality and pipeline movement, not automation volume',
      paragraphs: [
        'Set a baseline for time to first meaningful response, required fields complete, duplicate rate, time spent correcting CRM records, accepted hand-offs, meetings booked and no-show rate. Define each measure precisely and segment by channel or team. Do not claim the automation caused a change unless the comparison accounts for seasonality, staffing, campaign mix and other material changes.',
        'Run a small pilot in shadow or draft mode, review a sample of routine and edge cases, and ask representatives where the suggestions added or removed work. NIST’s AI RMF Core offers a practical structure for assigning governance, mapping context, measuring performance and managing risk through the lifecycle [NIST AI RMF Core][1]. Expand only after the process owner accepts the evidence and monitoring plan.'
      ]
    }
  ],
  faq: [
    { q: 'What part of sales should a business automate first?', a: 'Start with a repeated, bounded hand-off such as capturing enquiry details, checking required fields, identifying possible duplicates or preparing a follow-up draft. Keep qualification and ownership rules visible.' },
    { q: 'Can AI decide which leads a sales team should ignore?', a: 'Do not make a generated score an unreviewable rejection rule. Preserve uncertainty, show the signals used, monitor for uneven outcomes and allow staff to correct the result.' },
    { q: 'How can a company measure AI sales automation?', a: 'Measure response time, record completeness, duplicates, correction effort, accepted hand-offs and meetings. Define the baseline and comparison period before attributing any change to automation.' },
    { q: 'Can AI send sales messages automatically?', a: 'Begin with approved drafts and human approval. Apply channel-specific permissions and stop rules, log the decision, and keep a fast pause mechanism for replies, opt-outs and exceptions.' }
  ],
  related: [
    { title: 'AI automation in India: a practical hub for business owners', url: '/ai-automation-in-india' },
    { title: 'Find the right workflow to automate', url: '/scorecard' },
    { title: 'The AI Opportunity Audit', url: '/audit' }
  ]
};