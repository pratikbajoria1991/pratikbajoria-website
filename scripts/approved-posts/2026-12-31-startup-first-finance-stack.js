module.exports = {
  title: 'What Should a Startup’s First Finance Stack in India Look Like?',
  seoTitle: 'What Should a Startup’s First Finance Stack in India Look Like?',
  metaDescription: 'A plain guide for Indian founders: the six parts of a first finance stack, what each must do, and the legal rules your accounting software has to meet.',
  category: 'Startup operations',
  image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=85',
  keywords: ['startup finance stack India', 'accounting software audit trail India', 'startup accounting tools India', 'e-invoicing threshold startup', 'first finance setup for founders'],
  excerpt: 'Your first finance stack does not need to be expensive. It needs six parts that talk to each other, one owner, and accounting software that meets India’s audit trail rule.',
  sources: [
    { title: 'SR Batliboi: Audit trail implementation challenges and learnings from the first year', url: 'https://www.srbatliboi.in/article/audit-trail-implementation-challenges-and-learnings-from-first-year' },
    { title: 'Microsoft Learn: Audit trail and edit logs for accounting software in India (Rule 3(5) daily backup)', url: 'https://learn.microsoft.com/en-us/dynamics365/finance/localizations/india/india-audit-trail-edit' },
    { title: 'GST e-invoice portal: notifications, including Notification No. 10/2023 Central Tax', url: 'https://einvoice1.gst.gov.in/Others/Notifications' }
  ],
  intro: [
    'A startup’s first finance stack in India needs six parts: a separate business bank account, accounting software that keeps an audit trail, an invoicing and collections tool, a way to capture expenses and bills, payroll once you hire, and a compliance calendar with a shared document folder. Start with the fewest tools that cover these six, connect them to one set of books, and give one person the job of closing the books every month. Buy more software only when a real problem shows up, not before.',
    'Many founders do the opposite. They sign up for a payments app, a spend card, a payroll tool and a dashboard in the first quarter, and none of them feed the same ledger. The result looks modern but cannot answer simple questions, such as how much cash is left or which customer has not paid. This guide sets out what each part must do, so you can pick tools that fit together.'
  ],
  sections: [
    {
      heading: 'Part 1: A separate business bank account',
      paragraphs: [
        'Everything starts here. Keep business money in a current account in the company’s name, and never mix it with a founder’s personal account. Every other tool will read from this account, so choose a bank that gives you a clean statement download or a feed your accounting software can import.'
      ],
      bullets: [
        'Open the account in the company’s name as soon as incorporation is done.',
        'Give payment approval to at least two people, so one person alone cannot move large sums.',
        'Pay founders a salary or reimburse them through the books, never by personal transfers that nobody records.'
      ]
    },
    {
      heading: 'Part 2: Accounting software that meets India’s rules',
      bulletsLast: true,
      paragraphs: [
        'This is the core of the stack, and it is the one choice that carries a legal requirement. Since 1 April 2023, every company in India that keeps its books in accounting software must use software that records an audit trail, an edit log of each change with the date and the person who made it, and the audit trail cannot be switched off. The same rules require books kept in electronic form to have a daily backup on servers physically located in India ([SR Batliboi on the audit trail rule][1]; [Microsoft Learn on Rule 3(5)][2]).',
        'In practice, that rules out keeping the company’s books in a plain spreadsheet. Guidance on the rule notes that a spreadsheet used as part of the books of account also attracts the audit trail requirement, which most spreadsheets cannot meet. Popular Indian options such as TallyPrime and Zoho Books offer audit trail settings, but check the current version, confirm the setting is on, and ask the vendor where backups are stored.'
      ],
      bullets: [
        'Confirm the audit trail is on and cannot be disabled by a normal user.',
        'Confirm a daily backup is kept on servers in India, and note who can restore it.',
        'Set up a chart of accounts once, with your accountant, and do not let everyone add new ledgers.'
      ],
      after: [
        'If you already use TallyPrime, the [guide to automating TallyPrime data entry without losing control](/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books) shows where automation helps and where a person must still check.'
      ]
    },
    {
      heading: 'Part 3: Invoicing and collections',
      bulletsLast: true,
      paragraphs: [
        'Cash comes in through invoices, so this part matters more than any dashboard. Your invoicing tool should create GST-compliant invoices, post them straight into the accounting software, and show which invoices are overdue.',
        'Watch the e-invoicing rule as you grow. Under GST, e-invoicing is mandatory for registered businesses whose aggregate turnover crossed ₹5 crore in any financial year from 2017-18 onwards, under CBIC Notification No. 10/2023 ([GST e-invoice portal notifications][3]). Turnover is counted across all GSTINs on one PAN, and once you cross the line it keeps applying even if sales fall later. Pick an invoicing tool that can generate e-invoices now, so you do not have to switch in a hurry.'
      ],
      bullets: [
        'Use one invoice numbering series per GSTIN, issued from one tool.',
        'Match every customer payment to an invoice in the books, not just in the bank.',
        'Review overdue invoices every week, with a named person who follows up.'
      ],
      after: [
        'The [MSME invoice follow-up workflow](/blog/2026-12-12-msme-invoice-follow-up-a-practical-workflow-for-cleaner-collections) sets out a simple weekly routine.'
      ]
    },
    {
      heading: 'Part 4: Expenses, bills and vendor payments',
      paragraphs: [
        'Every rupee that goes out needs a bill or receipt behind it, especially if you want to claim GST input credit. Pick one place where vendor bills and employee expense receipts are collected, approved and then posted to the books.'
      ],
      bullets: [
        'Collect bills in one inbox or folder, not across personal WhatsApp chats.',
        'Approve before you pay, and record who approved.',
        'Deduct TDS where the law requires it at the time of payment, with your accountant’s guidance on which payments are covered.'
      ]
    },
    {
      heading: 'Part 5: Payroll, once you hire',
      paragraphs: [
        'You do not need a payroll tool for the founders alone. Once you have employees, use a payroll process that calculates salary, TDS on salary and statutory deductions such as provident fund where they apply, and posts one summary journal into the accounting software each month. Keep salary details visible only to the people who need them.'
      ]
    },
    {
      heading: 'Part 6: A compliance calendar and one document folder',
      paragraphs: [
        'The last part is not software at all. Keep a shared calendar of every filing date your company has, such as GST returns, TDS payments and returns, and annual company filings, with an owner for each. Keep one folder, with clear access rights, for incorporation documents, board minutes, agreements, invoices and filed returns.',
        'This folder is what investors ask for later. The [checklist for investor due diligence](/blog/2026-12-19-what-does-a-startup-need-ready-before-investor-due-diligence) shows how a tidy folder from day one saves weeks when a term sheet arrives.'
      ]
    },
    {
      heading: 'How the six parts should connect',
      paragraphs: [
        'The test of a good first stack is simple: can you close last month’s books within the first two weeks of this month and explain the cash balance? To pass, the six parts should feed one ledger.'
      ],
      bullets: [
        'The bank feed and invoices flow into the accounting software.',
        'Approved bills and expenses flow into the accounting software.',
        'Payroll posts one journal a month.',
        'One person reconciles the bank, reviews overdue invoices and closes the month.',
        'A short monthly report goes to the founders.'
      ],
      after: [
        'When that report needs to grow into something investors read, the guide to [building a monthly MIS pack investors actually read](/blog/2026-12-22-how-should-a-founder-build-a-monthly-mis-pack-investors-actually-read) is the next step.'
      ]
    },
    {
      heading: 'When to add more tools',
      paragraphs: [
        'Add a tool only when one of these shows up: month-end close keeps slipping, the same data is typed twice, approvals are lost, or you cannot see cash for the next few months. Then fix that one problem. A spend card, a forecasting tool or an AI assistant for bank categorisation can all help, but each should post into the same books.',
        'This guide is general information, not tax or legal advice. Confirm your GST, TDS and company law obligations with a qualified professional who acts for your company.',
        'If you are setting up operations more broadly, the [startup operations page](/startup-operations) and the [90-day startup operations blueprint](/blog/2026-12-16-india-startup-operations-a-practical-90-day-setup-blueprint) cover the rest of the first quarter.'
      ]
    }
  ],
  faq: [
    { q: 'What finance tools does an Indian startup need first?', a: 'A separate business bank account, accounting software with an audit trail, an invoicing tool that posts into the books, one place to collect and approve bills and expenses, payroll once you hire, and a compliance calendar with a shared document folder.' },
    { q: 'Can a startup keep its books in Excel or Google Sheets?', a: 'For a company, it is risky. Since 1 April 2023, companies that keep books in accounting software must use software with an audit trail that cannot be disabled, and guidance on the rule treats spreadsheets used as books of account as covered too. Most spreadsheets cannot meet that requirement.' },
    { q: 'When does a startup need e-invoicing under GST?', a: 'E-invoicing is mandatory once aggregate turnover across all GSTINs on the same PAN crosses ₹5 crore in any financial year from 2017-18 onwards. Once it applies, it continues even if turnover later falls.' },
    { q: 'Does accounting data have to be stored in India?', a: 'The Companies (Accounts) Rules require a daily backup of books kept in electronic form on servers physically located in India. Ask your software vendor where backups are stored and confirm this in writing.' },
    { q: 'Who should own the finance stack in a small startup?', a: 'One named person, often a founder at first, should own the monthly close: reconciling the bank, reviewing overdue invoices and sending a short report. An outside accountant can do the work, but someone inside the company must still review it.' }
  ],
  related: [
    { title: 'India Startup Operations: A Practical 90-Day Setup Blueprint', url: '/blog/2026-12-16-india-startup-operations-a-practical-90-day-setup-blueprint' },
    { title: 'What Does a Startup Need Ready Before Investor Due Diligence?', url: '/blog/2026-12-19-what-does-a-startup-need-ready-before-investor-due-diligence' }
  ]
};
