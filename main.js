import './style.css'

const researchAreas = [
  { no: '01', title: 'Health technology', text: 'Software that helps research teams structure questions, compare evidence, and work with repeatable methods.' },
  { no: '02', title: 'Bioinformatics', text: 'Tools for biological data workflows, visual analysis, and research-ready computational experiments.' },
  { no: '03', title: 'Protein software', text: 'Early-stage modelling and analysis concepts for protein-related research questions.' },
  { no: '04', title: 'Simulation systems', text: 'Remote-friendly simulators that let teams explore a model before committing to expensive physical work.' },
]

const costs = [
  ['Website & identity', '₹1.5L–₹5L', 'Concept site, brand system, content, and enquiry flow'],
  ['Secure backend', '₹3L–₹10L', 'Accounts, project records, APIs, audit trail, and controlled access'],
  ['Simulator prototype', '₹5L–₹20L', 'One focused research model with a testable interface'],
  ['Computing & storage', '₹1L–₹6L / year', 'Cloud compute, backups, data storage, and monitoring'],
  ['Research team', '₹12L–₹45L / year', 'Small technical team plus health-science and lab-testing support'],
  ['Safety & scientific review', '₹2L–₹10L', 'Independent review, testing protocol, and responsible-research controls'],
  ['Legal & privacy setup', '₹1L–₹6L', 'Company, contracts, data governance, and regulatory advice'],
  ['Future lab setup', '₹25L–₹1.5Cr+', 'Only after a validated research direction and qualified review'],
]

const app = document.querySelector('#app')
app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="CretaMadLab home"><span class="brand-mark">CM</span><span>Creta<span>Mad</span>Lab</span></a>
    <nav class="nav" aria-label="Primary navigation">
      <a href="#research">Research</a><a href="#estimate">Estimate</a><a href="#responsible">Responsible work</a><a href="#contact" class="nav-cta">Start a conversation ↗</a>
    </nav>
    <button class="menu-btn" aria-label="Toggle navigation">Menu</button>
  </header>

  <main id="top">
    <section class="hero section-wrap">
      <div class="hero-kicker"><span class="pulse"></span> Proposed research initiative · India</div>
      <div class="hero-grid">
        <div>
          <h1>Build the instrument<br /><em>before</em> the claim.</h1>
          <p class="hero-copy">CretaMadLab is a proposed research studio for turning healthcare and biological questions into safe, testable software and simulation tools.</p>
          <div class="hero-actions"><a class="button button-dark" href="#research">Explore the direction <span>↓</span></a><a class="text-link" href="#estimate">See the planning estimate →</a></div>
        </div>
        <div class="hero-note">
          <div class="note-index">FIELD NOTE / 001</div>
          <div class="signal-art"><span></span><span></span><span></span><span></span></div>
          <p>Small team. Real responsibility. Evidence before scale.</p>
          <div class="note-rule"></div>
          <small>Concept stage · no patient service claimed</small>
        </div>
      </div>
      <div class="hero-footer"><span>From biological questions</span><span class="line"></span><span>to testable software</span></div>
    </section>

    <section id="research" class="section-wrap research-section">
      <div class="section-label"><span>01</span><span>Research direction</span></div>
      <div class="section-heading"><h2>A focused studio for <em>useful</em> science.</h2><p>We start with one question, one measurable prototype, and one responsible path to learn what works.</p></div>
      <div class="research-list">${researchAreas.map((item) => `<article class="research-item"><span class="item-no">${item.no}</span><div><h3>${item.title}</h3><p>${item.text}</p></div><span class="arrow">↗</span></article>`).join('')}</div>
    </section>

    <section class="dark-band">
      <div class="section-wrap dark-grid">
        <div><div class="section-label light"><span>02</span><span>Software before hardware</span></div><h2>Simulate the question.<br /><em>Then</em> build the answer.</h2></div>
        <div class="dark-copy"><p>A remote-first simulator can help a small research team model a workflow, test assumptions, and identify what deserves deeper scientific or laboratory investment.</p><p class="micro-note">The first version should be a controlled demonstrator—not a medical product, diagnostic service, or treatment system.</p></div>
      </div>
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
    </section>

    <section id="estimate" class="section-wrap estimate-section">
      <div class="section-label"><span>03</span><span>India planning estimate</span></div>
      <div class="section-heading estimate-heading"><h2>A map for the <em>first</em> investment.</h2><p>Indicative planning ranges in Indian rupees. These are not vendor quotations or a funding commitment.</p></div>
      <div class="estimate-ledger"><div class="ledger-head"><span>Workstream</span><span>Indicative range</span><span>What it covers</span></div>${costs.map((row, i) => `<div class="ledger-row"><span><b>0${i + 1}</b>${row[0]}</span><strong>${row[1]}</strong><span>${row[2]}</span></div>`).join('')}</div>
      <div class="estimate-total"><span>Planning envelope</span><strong>₹50L–₹2Cr+</strong><small>depending on team, simulator depth, review, and future lab ambitions</small></div>
    </section>

    <section id="responsible" class="responsible-section section-wrap">
      <div class="responsible-card"><div class="section-label light"><span>04</span><span>Responsible research</span></div><h2>Ambition needs<br /><em>boundaries.</em></h2><p>CretaMadLab will describe concepts honestly, protect sensitive data, seek scientific review, and separate a software prototype from a validated medical or laboratory result. This page does not claim company registration, an operating lab, patient treatment, or validated medical results.</p><div class="principles"><span>01 / Consent</span><span>02 / Privacy</span><span>03 / Review</span><span>04 / Evidence</span></div></div>
      <div class="role-card"><span class="role-tag">Proposed team shape</span><h3>Small by design.</h3><p>Each project begins with a technical lead, a health-science adviser, and a testing/review function. Partnerships can add expertise without creating a crowd around an unclear question.</p><a href="#contact" class="text-link light-link">Discuss a research partnership →</a></div>
    </section>

    <section class="section-wrap partnership-section">
      <div class="section-label"><span>05</span><span>Future collaborators</span></div>
      <div class="partner-grid"><h2>Make the next<br /><em>right</em> connection.</h2><div><p>Universities, laboratories, pharmaceutical teams, responsible investors, and technical collaborators can help turn a validated concept into a stronger research programme.</p><a class="button button-teal" href="#contact">Open an enquiry <span>↗</span></a></div></div>
    </section>

    <section id="contact" class="contact-section section-wrap"><div><div class="section-label light"><span>06</span><span>Contact</span></div><h2>Have a serious<br /><em>question?</em></h2></div><form class="contact-form" onsubmit="return false"><label>Your name<input type="text" placeholder="Name" /></label><label>What are you exploring?<textarea rows="3" placeholder="A research question, partnership, or technical idea"></textarea></label><button class="button button-light" type="submit">Prepare an enquiry <span>↗</span></button><small>This concept form does not send data yet.</small></form></section>
  </main>

  <footer class="site-footer section-wrap"><div class="brand"><span class="brand-mark">CM</span><span>Creta<span>Mad</span>Lab</span></div><p>Proposed health technology & bioinformatics research initiative · India</p><span>© 2026 concept stage</span></footer>
`

document.querySelector('.menu-btn').addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'))
