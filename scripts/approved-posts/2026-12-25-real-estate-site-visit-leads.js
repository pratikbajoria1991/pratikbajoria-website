module.exports = {
  title: 'How Can Real Estate Developers Use AI to Qualify Site-Visit Leads?',
  seoTitle: 'AI Lead Qualification for Real Estate Site Visits in India',
  metaDescription: 'How Indian real estate developers can use AI to qualify enquiries before a site visit, which questions to ask, where a person must step in, and the RERA, TRAI and DPDP points to check.',
  category: 'Real estate & infrastructure',
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85',
  keywords: ['AI lead qualification real estate India', 'real estate site visit leads AI', 'RERA advertisement registration number', 'TRAI 1600 series real estate calls', 'DPDP real estate leads'],
  excerpt: 'A practical guide for Indian developers: use AI to sort enquiries before a site visit, keep a person in charge of booking and pricing, and check RERA, TRAI and DPDP rules first.',
  sources: [
    { title: 'Andhra Pradesh RERA: Provisions of the Real Estate (Regulation and Development) Act, 2016 on advertisements', url: 'https://rera.ap.gov.in/RERA/Views/AdvertisementGuidelines.aspx' },
    { title: 'TRAI Press Release No. 11 of 2025: amendments to the Telecom Commercial Communications Customer Preference Regulations', url: 'https://cms.trai.gov.in/sites/default/files/2025-02/PR_No.11of2025.pdf' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' }
  ],
  intro: [
    'AI can reply to every new enquiry within minutes, ask a few agreed questions (budget band, configuration, location, timeline, loan need), score the answers against rules your sales head sets, and book a site visit only for buyers who fit. A person should still own pricing, offers, any promise about the project and every call the buyer asks for. Before go-live, check that every ad and message carries the project’s RERA registration details, that your calls and SMS follow TRAI’s commercial communication rules, and that you record consent for the personal data you collect.',
    'Most developers do not have a lead shortage. They have a sorting problem. Portal enquiries, Meta ads, hoardings and channel partners all send names and numbers into one sheet or CRM, and the site team spends weekends showing the same sample flat to people who were never going to buy in this project. Meanwhile the serious buyer who enquired at 11 PM waited until Monday for a call and booked elsewhere.',
    'AI helps by doing the first conversation quickly and consistently. It does not replace your sales team. It decides who your sales team should meet first.'
  ],
  sections: [
    {
      heading: 'What “qualifying a site-visit lead” actually means',
      paragraphs: [
        'A qualified site-visit lead is a buyer whose needs match what the project can offer, who can plausibly afford it, and who intends to decide within a period your team cares about. Everything else is still a lead, but it belongs in a nurture list, not on Saturday’s visit schedule.',
        'Write your own definition before you automate anything. Most developers end up with four or five questions:'
      ],
      bullets: [
        '**Configuration:** which unit type the buyer wants, and whether this project has it.',
        '**Budget band:** a range the buyer is comfortable with, asked as bands rather than an exact figure.',
        '**Location fit:** where they live or work today, and whether the project’s location suits them.',
        '**Timeline:** when they plan to buy or move in, and whether ready or under-construction stock matters.',
        '**Funding:** whether they expect a home loan, so your team can bring the right people to the visit.'
      ],
      after: ['Keep the list short. Every extra question loses some buyers, and AI does not change that.']
    },
    {
      heading: 'How the workflow runs, step by step',
      bullets: [
        '**Capture every enquiry in one place.** Route portal leads, ad forms, website forms and call-tracking numbers into one CRM or sheet, with the source recorded. If enquiries still arrive in five inboxes, fix that first.',
        '**Reply fast with an approved first message.** The AI sends a short message on the channel the buyer used (WhatsApp, SMS or email), names the project, states its RERA registration number and asks if now is a good time for a few questions.',
        '**Ask the agreed questions.** The AI asks your four or five questions in plain language, in the buyer’s language where possible, and records the answers in structured fields, not just a chat transcript.',
        '**Score against rules your sales head owns.** Use simple rules first, such as “budget band matches at least one available configuration” and “timeline within six months”. A model can suggest a score, but the rules decide. Change them on paper before you change them in the tool.',
        '**Book, nurture or hand over.** A buyer who fits gets two or three visit slots from your real calendar. A buyer who does not fit yet goes to a nurture list with their consent. Anyone who asks for a person, asks about price negotiation, or sounds unsure about the AI goes straight to a named salesperson.',
        '**Brief the site team before the visit.** The salesperson sees the buyer’s answers, source and conversation before they meet, so the visit starts at question six, not question one.',
        '**Record the outcome.** After the visit, the team marks visited, no-show, booked or lost, with a reason. That outcome data is what tells you whether the scoring rules work.'
      ]
    },
    {
      heading: 'Where a person must stay in charge',
      paragraphs: ['AI is good at the repeated first conversation. It is the wrong tool for anything that commits the developer. Keep these with people:'],
      bullets: [
        '**Price, discounts and offers.** The AI can share the published price list if you approve one, but it should never negotiate or invent a scheme.',
        '**Promises about the project.** Possession dates, approvals, amenities and carpet areas must come only from the approved, RERA-registered project documents. Do not let a model answer these from memory or from a portal listing.',
        '**Loan and legal questions.** Point buyers to your loan desk or their own adviser rather than letting the AI give an opinion.',
        '**Complaints and sensitive situations.** A buyer who is upset, or who mentions a personal hardship, should reach a person at once.'
      ],
      after: ['A useful test: if a wrong answer could end up quoted back to you in a complaint or a dispute, the AI should not be giving that answer alone.']
    },
    {
      heading: 'Rules to check before you switch it on',
      paragraphs: [
        'This section is general information, not legal advice. Confirm the specifics for your project and state with your own counsel.',
        '**RERA advertising.** Under the Real Estate (Regulation and Development) Act, 2016, a promoter cannot advertise, market, book, sell or offer for sale a project that is not registered, and the registration number has to appear on advertisements and the website, as summarised in this [Andhra Pradesh RERA advertisement guideline][1]. Treat every automated message as an advertisement: put the project’s registration number in your approved templates, and never let the AI pitch a project or phase that is not yet registered.',
        '**TRAI rules on calls and SMS.** TRAI’s February 2025 amendment to its commercial communication regulations keeps the 140 series for promotional calls, designates the 1600 series for transactional and service calls, and stops senders from using normal 10-digit numbers for telemarketing, according to [TRAI’s press release][2]. The same release limits how long implied consent lasts and says a sender must wait 90 days before asking again after a customer opts out. If your AI places calls or sends SMS, check with your telecom provider how each type of message is classified and which headers or number series you must use. An AI voice agent calling from a staff member’s mobile number is exactly what these rules target.',
        '**Personal data under DPDP.** Lead qualification collects names, numbers, budgets and sometimes income or loan details. The Digital Personal Data Protection Rules, 2025 were notified in November 2025 with a phased compliance period, and they expect reasonable security safeguards and prompt breach notices, as set out in the [PIB backgrounder on the DPDP Rules][3]. In practice: say why you are asking each question, collect only what the scoring needs, record consent for follow-up messages, let buyers opt out easily, and know which AI and messaging vendors can see the data.',
        '**WhatsApp’s own policies.** If you use the WhatsApp Business Platform, business-initiated messages need opt-in and pre-approved templates. Build your first message and follow-ups as templates and get them approved before launch.'
      ]
    },
    {
      heading: 'How to tell if it is working',
      paragraphs: ['Measure before and after, using your own numbers. Record a baseline for four to six weeks before go-live, then compare:'],
      bullets: [
        '**Time to first reply** for new enquiries, especially at night and on weekends.',
        '**Share of enquiries that answer the qualifying questions.**',
        '**Visit show-up rate** for AI-booked visits against visits booked the old way.',
        '**Visit-to-booking rate**, which tells you whether the scoring sends the right buyers.',
        '**Hand-over rate**, the share of conversations that needed a person, and why.'
      ],
      after: ['If show-ups rise but bookings do not, your scoring rules are too loose. If buyers drop off during the questions, you are asking too many or asking them badly. Review the rules monthly with the sales head, not just the tool settings.']
    },
    {
      heading: 'Where to start',
      paragraphs: [
        'Pick one project and one enquiry source, such as the project’s ad forms, and run the workflow there first with a person reading every AI conversation for the first few weeks. Expand to other sources only when the hand-over and outcome data look right.',
        'You can rank this against your other workflows with the [free AI Opportunity Scorecard](/scorecard). For the wider lead-to-meeting design, see the [AI sales workflow automation guide](/blog/2026-12-13-ai-sales-workflow-automation-a-practical-lead-to-meeting-operating-guide), and for WhatsApp limits, see [Can WhatsApp automate order updates for an Indian MSME?](/blog/2026-12-21-can-whatsapp-automate-order-updates-for-an-indian-msme-and-where-are-the-limits). If you want an outside view before you build, the [AI Opportunity Audit](/audit) is the first step.'
      ]
    }
  ],
  faq: [
    { q: 'Can AI qualify real estate leads without a salesperson?', a: 'AI can handle the first conversation, ask agreed questions and book visits for buyers who fit. A salesperson should still own pricing, offers, project promises and any buyer who asks for a person.' },
    { q: 'What questions should AI ask before booking a site visit?', a: 'Keep it to four or five: preferred configuration, budget band, location fit, buying timeline and whether a home loan is needed. Ask budget as a range, and explain why you are asking.' },
    { q: 'Can an AI voice agent call real estate leads in India?', a: 'Only within TRAI’s commercial communication rules. Promotional calls use the 140 series, transactional and service calls use the 1600 series, and normal 10-digit numbers should not be used for telemarketing. Check the classification of each call type with your telecom provider and counsel.' },
    { q: 'Does an automated WhatsApp message need the RERA registration number?', a: 'Treat any message that markets a project as an advertisement. Including the project’s RERA registration number in approved templates is the safe default, and an unregistered project should not be marketed at all.' },
    { q: 'How do I know if AI lead scoring is working?', a: 'Compare a pre-launch baseline with results after go-live: time to first reply, visit show-up rate, visit-to-booking rate and how often conversations need a person.' }
  ],
  related: [
    { title: 'AI sales workflow automation: a practical lead-to-meeting operating guide', url: '/blog/2026-12-13-ai-sales-workflow-automation-a-practical-lead-to-meeting-operating-guide' },
    { title: 'Can WhatsApp automate order updates for an Indian MSME, and where are the limits?', url: '/blog/2026-12-21-can-whatsapp-automate-order-updates-for-an-indian-msme-and-where-are-the-limits' },
    { title: 'How can clinics automate appointment reminders while respecting patient data rules?', url: '/blog/2026-12-25-how-can-clinics-automate-appointment-reminders-while-respecting-patient-data-rules' }
  ]
};
