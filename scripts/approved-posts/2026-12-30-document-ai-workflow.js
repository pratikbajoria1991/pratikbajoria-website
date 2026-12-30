module.exports = {
  slug: 'how-do-you-document-an-ai-workflow-so-it-survives-staff-turnover',
  title: 'How Do You Document an AI Workflow So It Survives Staff Turnover?',
  seoTitle: 'How to Document an AI Workflow So It Survives Staff Turnover',
  metaDescription: 'A plain guide for Indian business owners and ops heads: the one-page record every AI workflow needs, who owns it, and how to test that someone new can run it.',
  category: 'AI leadership',
  image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=1200&q=85',
  keywords: ['document AI workflow', 'AI workflow documentation', 'AI handover staff turnover', 'AI workflow owner', 'AI governance small business India'],
  excerpt: 'When the person who built an AI workflow leaves, the workflow often stops being trusted. Here is what to write down, where to keep it, and how to check it works without them.',
  sources: [
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'ISO/IEC 42001:2023 Artificial intelligence management system', url: 'https://www.iso.org/standard/42001' },
    { title: 'PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' }
  ],
  intro: [
    'Write down five things for every AI workflow: what it does and why, what data it reads and what it is allowed to change, the exact steps and prompts, who reviews its output, and how to switch it off and do the work by hand. Keep that record in one shared place the company owns, not in one person’s laptop or chat history. Then test it: ask someone who did not build the workflow to run it for a day using only the record.'
  ],
  sections: [
    {
      heading: 'Why AI workflows break when people leave',
      paragraphs: [
        'Most AI workflows in growing Indian companies start with one keen person. A sales executive builds a prompt for proposals, an accounts assistant sets up an invoice-reading tool, an ops manager connects a WhatsApp bot to the order sheet. It works, so others start relying on it.',
        'The trouble is that the knowledge sits with that one person. The prompt lives in their chat history, the login is on their email, and the reason for a rule (“never send the reminder on Sundays”) exists only in their head. When they move on, the workflow either stops or keeps running with nobody who understands why it does what it does. The second case is worse, because nobody notices when it starts getting things wrong.',
        'NIST’s AI Risk Management Framework treats governance as something that runs across the whole life of an AI system, including clear roles and documented responsibilities, rather than a one-time setup step ([NIST AI RMF Core][1]). ISO/IEC 42001 takes the same view of maintaining and continually improving an AI management system ([ISO/IEC 42001][2]). You do not need certification to use the idea. You need a record that outlives the person who wrote it.'
      ]
    },
    {
      heading: 'The one-page record every AI workflow needs',
      paragraphs: [
        'Keep it short enough that people actually update it. One page per workflow is a good target.'
      ],
      bullets: [
        '**Purpose:** what the workflow does, for whom, and what “done well” looks like.',
        '**Owner:** one named business owner and one named backup, by role as well as name.',
        '**Tools and accounts:** which AI tool, which version or plan, and which company account it runs on.',
        '**Data in, actions out:** what data it reads, whether any of it is personal data, and what it is allowed to send, change or approve.',
        '**Steps and prompts:** the exact prompts or settings, saved as text, with the date of the last change.',
        '**Review points:** which outputs a person checks before they go out, and what they check for.',
        '**Known failure cases:** the mistakes it has made before and how they were caught.',
        '**Off switch and manual fallback:** how to stop it, and how the team does the work by hand if it stops.'
      ]
    },
    {
      heading: 'Where to keep it',
      paragraphs: [
        'Put the record where the company, not the individual, controls access: a shared drive folder, the company wiki or the same place you keep your standard operating procedures. Link it from the tool itself where you can, for example in the description of the automation.',
        'Two habits prevent most handover pain. First, run AI tools on company accounts, not personal ones, so access does not leave with the employee. Second, store prompts as text in the record, not only inside the tool, so you can rebuild the workflow if you change tools.',
        'If a workflow touches customer, patient or employee data, the record also helps with data protection. The Digital Personal Data Protection Rules, 2025, notified on 13 November 2025, expect data fiduciaries to keep reasonable security safeguards ([PIB DPDP Rules backgrounder][4]). Knowing which AI tool sees which personal data, and who can reach it, is part of that. This is general information, not legal advice; confirm your obligations with your own counsel.'
      ]
    },
    {
      heading: 'Who owns the record',
      paragraphs: [
        'The business owner of the workflow owns the record, not IT and not the vendor. They update it whenever the prompt, tool, data or review step changes, and they review it at least once a quarter even if nothing has changed.',
        'India’s AI Governance Guidelines, unveiled by MeitY on 5 November 2025, call for accountable and transparent use of AI ([MeitY AI Governance Guidelines][3]). In a 50 to 500 person company, accountability in practice means a name against every workflow and a backup who has actually run it.'
      ]
    },
    {
      heading: 'The turnover test',
      paragraphs: [
        'A record is only useful if someone else can follow it. Once a quarter, pick one workflow and ask the backup owner to run it for a full day using only the written record, without asking the main owner.'
      ],
      bullets: [
        'Could they find the record and the login?',
        'Did the steps and prompts produce the same quality of output?',
        'Did they know what to check before anything went out?',
        'Could they switch it off and do the work by hand?'
      ],
      after: [
        'Every “no” is a gap to fix in the record that week. Add the test to your exit checklist too: before anyone who owns an AI workflow leaves, their backup runs it once while they are still around to answer questions.'
      ]
    },
    {
      heading: 'Common mistakes',
      paragraphs: [],
      bullets: [
        'Writing the record once at launch and never touching it again.',
        'Keeping prompts only inside the tool or in a personal chat history.',
        'Naming a team as the owner instead of a person.',
        'Leaving out the manual fallback because “the tool never goes down”.',
        'Running the workflow on an employee’s personal email or card.'
      ]
    },
    {
      heading: 'Where to start this week',
      paragraphs: [
        'List every AI workflow your teams rely on, including the informal ones. For each, write the one-page record above and name an owner and a backup. Start with the workflows that touch money, customers or personal data.',
        'If you want help finding and ranking those workflows, the [free AI Opportunity Scorecard](/scorecard) is a quick first pass, and the [AI Opportunity Audit](/audit) gives you an outside view. For who should hold overall responsibility, see [Who Should Own AI in a 50 to 500 Person Company?](/blog/2026-12-28-who-should-own-ai-in-a-50-to-500-person-company).'
      ]
    }
  ],
  faq: [
    { q: 'What should AI workflow documentation include?', a: 'The purpose, a named owner and backup, the tools and accounts used, what data it reads and what it can change, the exact prompts or settings, the human review points, known failure cases, and how to switch it off and do the work by hand.' },
    { q: 'Who should own the documentation for an AI workflow?', a: 'The business owner of the workflow, with a named backup. IT can host it and a vendor can contribute, but the person accountable for the outcome should keep it current.' },
    { q: 'How often should AI workflow documentation be updated?', a: 'Whenever the prompt, tool, data source or review step changes, and at least once a quarter even if nothing has changed.' },
    { q: 'How do you check that documentation is good enough?', a: 'Ask someone who did not build the workflow to run it for a day using only the written record. Anything they cannot do without help is a gap to fix.' }
  ],
  related: [
    { title: 'Who Should Own AI in a 50 to 500 Person Company?', url: '/blog/2026-12-28-who-should-own-ai-in-a-50-to-500-person-company' },
    { title: 'How Can a Professional Services Firm Draft Proposals with AI Safely?', url: '/blog/2026-12-29-how-can-a-professional-services-firm-draft-proposals-with-ai-safely' }
  ]
};
