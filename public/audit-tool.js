(() => {
  const form = document.getElementById('opportunity-scan-form');
  const result = document.getElementById('opportunity-result');
  if (!form || !result) return;

  const copy = {
    operations: 'Choose one stable hand-off or document-heavy step; keep the final operational exception decision with its process owner.',
    sales: 'Start with lead enrichment, qualification or routing. Keep a person responsible for contact accuracy and customer-facing commitments.',
    service: 'Pilot intent classification or response drafting on a narrow enquiry type. Keep a person approving advice, refunds and sensitive replies.',
    finance: 'Start with a repeatable reconciliation, document intake or reporting preparation step. Keep posting, payment release and judgement-based conclusions under authorised review.',
    people: 'Limit a first pilot to administrative intake or policy search. Do not automate hiring, performance or employment decisions without rigorous governance and human accountability.',
    marketing: 'Test research organisation, content versioning or campaign reporting. Review claims, permissions and brand-sensitive copy before publication.',
    procurement: 'Start with document intake, quote comparison preparation or exception routing. Keep supplier approval and purchase commitments with an authorised owner.',
    technology: 'Start with support triage, knowledge retrieval or routine incident routing. Keep security-sensitive access and production changes under authorised review.',
    compliance: 'Start with obligation tracking, document classification or evidence preparation. Keep legal interpretation, risk acceptance and filing decisions with qualified owners.',
    product: 'Start with research synthesis, feedback classification or test preparation. Keep product commitments and release decisions with accountable leads.',
    logistics: 'Start with shipment document intake, status updates or exception routing. Keep safety, customs and customer-impacting decisions under human control.',
    admin: 'Start with request intake, scheduling or document routing. Keep access, spending and workplace decisions with authorised owners.',
    other: 'Select one recurring preparation or routing task. Keep consequential decisions with the responsible business owner.'
  };

  const valueOf = (name) => new FormData(form).get(name);
  const hourScore = (hours) => hours < 5 ? 1 : hours < 20 ? 2 : hours < 60 ? 3 : hours < 150 ? 4 : 5;
  const escapeText = (value) => String(value || '').replace(/[<>]/g, '');
  const setText = (id, value) => { document.getElementById(id).textContent = value; };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const volume = Number(valueOf('volume'));
    const minutes = Number(valueOf('minutes'));
    const hours = volume * minutes / 60;
    const ratings = {
      'Monthly handling effort': hourScore(hours),
      'Repeatability': Number(valueOf('repeatability')),
      'Process stability': Number(valueOf('stability')),
      'Digital input readiness': Number(valueOf('digital')),
      'Accountable ownership': Number(valueOf('owner'))
    };
    const score = Object.values(ratings).reduce((total, n) => total + n, 0);
    const weakest = Object.entries(ratings).filter(([, n]) => n <= 2).map(([label]) => label.toLowerCase());
    const risk = valueOf('risk');
    const review = form.elements.review.checked;
    let priority;
    let summary;

    if (risk === 'high' && !review) {
      priority = 'Redesign controls first';
      summary = 'Do not move this workflow into automated decision-making yet. The current control boundary is not strong enough for the stated consequence of an error.';
    } else if (score >= 20) {
      priority = 'Candidate for a scoped pilot';
      summary = 'Your answers indicate a useful first-pass fit: meaningful recurring work, with process and ownership signals to investigate. Validate the baseline and exceptions before selecting technology.';
    } else if (score >= 15) {
      priority = 'Promising after a readiness fix';
      summary = 'There may be an opportunity, but one or more readiness gaps should be improved before a pilot is funded.';
    } else {
      priority = 'Measure or standardise first';
      summary = 'The current evidence does not justify prioritising AI for this workflow. Improve the process baseline, documentation or ownership, then reassess.';
    }

    const functionName = form.elements.namedItem('function').selectedOptions[0].textContent;
    const industry = valueOf('industry');
    const pain = valueOf('pain');
    const usecase = valueOf('usecase');
    const benefit = valueOf('benefit');
    const why = escapeText(valueOf('why'));
    const workflow = escapeText(valueOf('workflow'));
    setText('opportunity-result-title', workflow || 'Workflow assessment');
    setText('opportunity-score-value', String(score));
    setText('opportunity-result-summary', summary);
    setText('opportunity-hours', `${hours.toLocaleString(undefined, { maximumFractionDigits: 1 })} hours/month at current handling time (not projected savings)`);
    setText('opportunity-priority', priority);
    setText('opportunity-problem', `${industry} · ${functionName}. Main friction: ${pain}. Why now: ${why}`);
    setText('opportunity-value', `Candidate use case: ${usecase}. Intended benefit to validate: ${benefit}. Establish a current baseline and compare the same measure during a controlled pilot.`);
    setText('opportunity-pilot', `${industry} · ${functionName}. Where: ${pain}. Candidate use case: ${usecase}. Why now: ${why}. Desired outcome: ${benefit}. ${copy[valueOf('function')] || copy.other}`);

    const control = risk === 'high'
      ? (review ? 'Keep named human approval, access restrictions, an exception queue and an auditable record. Test failure cases before any production use.' : 'High consequence plus no pre-decision review is a stop condition. Add accountable human approval, exception handling and an audit trail before any AI pilot.')
      : risk === 'medium'
        ? 'Keep a named reviewer for customer, cash or service-impacting outputs. Define escalation rules and sample-check errors during any pilot.'
        : 'Keep a rollback path and a named owner. Monitor incorrect outputs and exceptions even when they appear easy to reverse.';
    setText('opportunity-control', control);

    const improvements = document.getElementById('opportunity-improvements');
    improvements.replaceChildren();
    (weakest.length ? weakest : ['the baseline and exception rate']).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `Validate or improve ${item} with the people who run the workflow.`;
      improvements.appendChild(li);
    });

    const bookingText = `AI Opportunity Audit follow-up — Industry: ${industry}. Function: ${functionName}. Workflow: ${workflow}. Bottleneck: ${pain}. Why now: ${why}. Candidate use case: ${usecase}. Desired outcome: ${benefit}. Current workload estimate: ${hours.toFixed(1)} handling hours/month. First-pass score: ${score}/25. Priority: ${priority}. This is a self-reported screening result to validate.`;
    document.getElementById('opportunity-book-call').dataset.auditSummary = bookingText;
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('opportunity-print').addEventListener('click', () => window.print());
  document.getElementById('opportunity-reset').addEventListener('click', () => {
    result.hidden = true;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.elements.workflow.focus();
  });

  document.getElementById('opportunity-book-call').addEventListener('click', (event) => {
    const summary = event.currentTarget.dataset.auditSummary;
    const challenge = document.querySelector('#booking-form [name="challenge"]');
    if (summary && challenge) challenge.value = summary;
  }, true);
})();