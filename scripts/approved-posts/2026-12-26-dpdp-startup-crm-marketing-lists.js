const PIB = '[PIB backgrounder on the DPDP Rules][1]';
module.exports = {
  title: 'What Does the DPDP Act Mean for a Startup’s CRM and Marketing Lists?',
  seoTitle: 'DPDP Act for Startups: What It Means for Your CRM and Marketing Lists',
  metaDescription: 'A plain guide for Indian founders on what the DPDP Act and Rules mean for CRM records, email lists and lead forms, with a seven-step cleanup you can run now.',
  category: 'Startup operations',
  image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=85',
  keywords: ['DPDP Act startup CRM', 'DPDP Rules 2025 marketing lists', 'DPDP consent email list India', 'Data Fiduciary startup', 'DPDP compliance checklist startups'],
  excerpt: 'What the DPDP Act and Rules mean for a startup’s CRM, email lists and lead forms, and a seven-step cleanup founders can run before the phased deadlines.',
  sources: [
    { title: 'PIB Backgrounder: DPDP Rules, 2025 Notified (17 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' },
    { title: 'Digital Personal Data Protection Act, 2023 (MeitY)', url: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf' },
    { title: 'Digital Personal Data Protection Rules, 2025 (MeitY)', url: 'https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf' }
  ],
  intro: [
    'If your startup keeps names, emails and phone numbers in a CRM, a spreadsheet or an email tool, the Digital Personal Data Protection Act, 2023 applies to that data. The DPDP Rules, 2025, notified on 14 November 2025, give the Act full effect and allow an eighteen-month period for phased compliance. In practice, that means each contact needs a clear purpose and a lawful basis (usually consent), people must be able to withdraw consent as easily as they gave it, and you must delete or stop using data you no longer need. The work is mostly cleanup and process, not new software.',
    'This guide explains what changes for the CRM and marketing lists most startups already run, and gives a practical order of work. It is general information, not legal advice. Confirm your own obligations with qualified counsel.'
  ],
  sections: [
    {
      heading: 'Who the Act treats as responsible',
      paragraphs: [
        `The Act calls the business that decides why and how personal data is used a **Data Fiduciary**. If you collect leads and decide to email them, that is your startup, even when the data sits inside HubSpot, Zoho, Mailchimp or a Google Sheet. The tool provider is usually a **Data Processor**, working on your behalf. The person whose details you hold is the **Data Principal** (${PIB}).`,
        'That split matters because the duties sit with you. Buying a tool with good privacy settings does not move the responsibility to the vendor.'
      ]
    },
    {
      heading: 'What changes for your CRM',
      paragraphs: ['The Act rests on a short list of principles: consent and transparency, purpose limitation, data minimisation, accuracy, storage limitation, security safeguards and accountability ([PIB][1]). For a CRM, five of them turn into daily habits.'],
      bullets: [
        '**Know the purpose of every contact.** A lead who downloaded a pricing guide gave you their email for that guide and related follow-up, not for every newsletter you will ever send.',
        '**Record how and when consent was given.** Keep the form, the date and the notice text the person saw. If you cannot show it, treat the consent as unclear.',
        '**Make withdrawal easy.** People may withdraw consent at any time. An unsubscribe link that works, and a process to stop sales calls when asked, are the minimum.',
        '**Answer rights requests on time.** Individuals can ask to access, correct, update or erase their data, and the Rules require a response within ninety days ([PIB][1]).',
        '**Delete what you no longer need.** Old trade-show lists, bought databases and contacts with no activity for years are risk without value.'
      ]
    },
    {
      heading: 'Marketing lists: where most startups are exposed',
      paragraphs: ['Three list types cause most of the trouble.'],
      bullets: [
        '**Bought or scraped lists.** You usually cannot show that these people agreed to hear from you, for your purpose. The safer course is to stop using them and delete them.',
        '**Event and webinar lists.** Registration consent often covers the event itself. Check what the form said before moving these contacts into a general newsletter.',
        '**Old customer and lead lists with no source recorded.** Run a re-permission email that asks people to confirm they still want to hear from you, and keep only those who say yes.'
      ],
      after: [
        'The Rules also require a separate consent notice that is clear and explains the specific purpose for which data is collected ([PIB][1]). Look at your lead forms with that in mind: one pre-ticked box that covers sales calls, newsletters and partner offers together is hard to defend.',
        'Commercial calls and SMS to Indian mobile numbers are also governed by TRAI’s telecom commercial communication rules, which have their own registration and preference requirements. Check those separately if you run calling or SMS campaigns.'
      ]
    },
    {
      heading: 'A seven-step CRM cleanup you can run now',
      bullets: [
        '**List every place personal data lives.** CRM, email tool, spreadsheets, WhatsApp exports, forms, ad platforms and shared drives.',
        '**Tag each list with its source and purpose.** Website form, event, referral, purchase, bought list or unknown.',
        '**Remove what you cannot justify.** Delete bought and scraped lists, and archive or delete contacts with no source.',
        '**Rewrite your lead forms.** One clear notice per purpose, separate unticked choices for marketing, and a link to your privacy notice.',
        '**Make withdrawal work end to end.** Test that an unsubscribe in your email tool also stops sales sequences and WhatsApp follow-ups.',
        '**Set a retention rule.** For example, review contacts with no engagement after a fixed period you choose, and delete or re-permission them.',
        '**Name one owner and publish a contact point.** The Rules require a clear contact for data queries, such as a designated officer or a Data Protection Officer ([PIB][1]).'
      ]
    },
    {
      heading: 'Where AI and automation fit',
      paragraphs: ['Many startups now feed CRM data into AI tools to score leads, write emails or summarise calls. Before you do, check three things: what personal data the tool receives, whether the vendor stores or trains on it, and whether your contract with the vendor covers how they process it on your behalf. Keep a short register of each automation, the data it reads and who reviews its output. If a workflow sends messages automatically, make sure it respects unsubscribes and withdrawn consent.']
    },
    {
      heading: 'Why it is worth doing now',
      paragraphs: [
        'The Act sets penalties of up to ₹250 crore for failing to keep reasonable security safeguards, and up to ₹200 crore each for failing to notify a breach or breaching obligations relating to children ([PIB][1]). Those are maximums, not likely outcomes for a small company, but they show how seriously the law treats data. A clean CRM is also a better sales tool: fewer bounces, better deliverability and lists of people who actually want to hear from you.',
        'If you want an outside view of where personal data flows through your sales and marketing tools, the [AI Opportunity Audit](/audit) maps those workflows before anything is automated. You can also rank your workflows yourself with the [free AI Opportunity Scorecard](/scorecard).'
      ]
    }
  ],
  faq: [
    { q: 'Does the DPDP Act apply to a small startup?', a: 'Yes. The Act applies to digital personal data whatever the size of the business. Extra duties, such as independent audits and impact assessments, apply only to entities notified as Significant Data Fiduciaries.' },
    { q: 'Can I keep emailing people who are already on my list?', a: 'Only if you can show they agreed to that use, or another lawful basis applies. Where the source or consent is unclear, a re-permission email is the safer route.' },
    { q: 'Is my CRM vendor responsible for compliance?', a: 'The vendor usually acts as a Data Processor on your behalf. You, as the Data Fiduciary, stay responsible for why and how the data is used, so check the vendor’s contract and security terms.' },
    { q: 'How quickly must I respond when someone asks to delete their data?', a: 'The Rules require Data Fiduciaries to address requests for access, correction, updating or erasure within ninety days.' },
    { q: 'Can I use bought contact lists for cold email?', a: 'It is hard to show valid consent for a bought list, for your purpose. Most startups are better off deleting such lists and building their own with clear notices.' }
  ],
  related: [
    { title: 'India startup operations: a practical 90-day setup blueprint', url: '/blog/2026-12-16-india-startup-operations-a-practical-90-day-setup-blueprint' },
    { title: 'AI sales workflow automation: a practical lead-to-meeting operating guide', url: '/blog/2026-12-13-ai-sales-workflow-automation-a-practical-lead-to-meeting-operating-guide' },
    { title: 'What does an AI readiness assessment check?', url: '/blog/2026-12-23-what-does-an-ai-readiness-assessment-check' }
  ]
};
