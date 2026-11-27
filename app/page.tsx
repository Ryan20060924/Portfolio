'use client';

import Image from 'next/image';
import { useState } from 'react';
import MotionRuntime from './motion-runtime';

const projects = [
  { id: '01', name: 'FakeShield', category: 'Trust / Review intelligence', summary: 'A review analysis tool that brings suspicious patterns into view: rating outliers, posting bursts, sentiment mismatch, and duplicates.', stack: 'PYTHON · FLASK · MYSQL · SCIKIT-LEARN', url: 'https://github.com/Ryan20060924/fakeshield', shape: 'shield', note: 'Detection logic · review analytics · admin panel' },
  { id: '02', name: 'Wordbench', category: 'Generative AI / Writing tools', summary: 'A compact AI writing studio for everyday tasks, from summaries and email drafts to code explanations, translations, and brainstorming.', stack: 'NODE · EXPRESS · REST API · JAVASCRIPT', url: 'https://github.com/Ryan20060924/wordbench/tree/main/wordbench', shape: 'wordbench', note: 'Multi-tool interface · server-side API handling' },
  { id: '03', name: 'FinTrack', category: 'Personal finance / Full stack', summary: 'A finance tracker for income, expenses, budgets, and savings goals, with views that make spending patterns easier to follow.', stack: 'REACT · EXPRESS · MYSQL · RECHARTS', url: 'https://github.com/Ryan20060924/loan-simulator/tree/master/finance-tracker', shape: 'fintrack', note: 'Authentication · budgets · analytics · CSV export' },
  { id: '04', name: 'Loan Simulator', category: 'Financial tools / Interactive', summary: 'An educational simulator for exploring EMI calculations, amortization, estimated eligibility, risk factors, and bank comparisons.', stack: 'JAVASCRIPT · HTML · CSS', url: 'https://github.com/Ryan20060924/loan-simulator/tree/master/Loan%20EMI%20and%20Credit%20Score%20Simulator', shape: 'loan', note: 'The credit score is a simulation, not an official bureau score.' },
];

const credentials = [
  { label: 'Cloud systems', items: ['Oracle Cloud Infrastructure 2025 Certified Foundations Associate — Oracle · 07 Nov 2025 · valid to 07 Nov 2027', 'Cloud Technologies — Infosys · 15 Feb 2026'] },
  { label: 'Artificial intelligence', items: ['Getting Started with Generative AI — IBM SkillsBuild · 14 Jun 2026', 'Introduction to Generative AI Studio — Google Cloud / SkillUp · 20 Dec 2025', 'Introduction to Artificial Intelligence — Infosys · 13 Dec 2025', 'Generative Models for Developers — Infosys · 22 Dec 2025', 'Generative AI Mastermind — Outskill · date not shown'] },
  { label: 'Data & intelligence', items: ['Design and Manage Analytics Solutions Using Power BI — Microsoft Learn · 11 Aug 2026', 'Introduction to Business Intelligence — Infosys · 24 Jan 2026', 'Multidimensional Data Modeling — Infosys · 04 Feb 2026', 'Introduction to Entity Relationship (ER) Modeling — Infosys · 10 Feb 2026'] },
];

const skillGroups = [
  ['ENGINEERING', 'React · JavaScript · Node.js · Express · Python · Flask · MySQL · REST APIs'],
  ['INTELLIGENCE', 'Generative AI · AI integrations · Cloud fundamentals · Power BI · Data modeling'],
  ['EXPERIENCE', 'UI/UX · Responsive interfaces · Wireframing · Product thinking · Clear communication'],
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function ProjectSignal({ shape }: { shape: string }) {
  return <div className={`project-signal signal-${shape}`} aria-hidden="true">
    <div className="signal-grid" />
    {shape === 'shield' && <svg viewBox="0 0 360 230"><circle cx="180" cy="112" r="77"/><circle cx="180" cy="112" r="51"/><circle cx="180" cy="112" r="24"/><path d="M180 22v180M90 112h180M115 48l130 128M245 48 115 176"/><path className="signal-highlight" d="M180 112l65-64"/><circle className="signal-node" cx="245" cy="48" r="5"/></svg>}
    {shape === 'wordbench' && <svg viewBox="0 0 360 230"><path d="M28 154c42 0 42-79 84-79s42 79 84 79 42-79 84-79 42 79 52 79"/><path d="M28 177c42 0 42-79 84-79s42 79 84 79 42-79 84-79 42 79 52 79"/><path d="M28 131c42 0 42-79 84-79s42 79 84 79 42-79 84-79 42 79 52 79"/><circle className="signal-node" cx="280" cy="98" r="5"/></svg>}
    {shape === 'fintrack' && <svg viewBox="0 0 360 230"><path d="M34 180h294M54 176v-43h49v43M124 176V99h49v77M194 176v-64h49v64M264 176V63h49v113"/><path className="signal-highlight" d="m55 112 69-33 70 26 70-66 49 15"/><circle className="signal-node" cx="264" cy="39" r="5"/></svg>}
    {shape === 'loan' && <svg viewBox="0 0 360 230"><path d="M35 175h290M50 175V58M50 144c50-2 54-64 100-62s56 46 92 39 41-53 77-57"/><path d="M50 104h272M50 66h272"/><circle className="signal-node" cx="319" cy="64" r="5"/><path className="signal-highlight" d="M50 144c50-2 54-64 100-62s56 46 92 39 41-53 77-57"/></svg>}
    <span className="signal-code">FIG. {shape.toUpperCase()} / 0{projects.findIndex((p) => p.shape === shape) + 1}</span>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<string | null>(null);
  const closeMenu = () => setMenuOpen(false);

  return <main>
    <MotionRuntime />
    <header className="topbar">
      <a className="archive-mark" href="#home" aria-label="Return to home">PERSONAL ARCHIVE <span> / 01</span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {[['Profile', '#about'], ['Approach', '#approach'], ['Projects', '#work'], ['Learning', '#learning']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Connect <Arrow /></a>
      </nav>
    </header>

    <section className="hero" id="home">
      <div className="hero-image" aria-hidden="true"><Image src="/images/archive-bust.png" alt="" fill priority sizes="(max-width: 720px) 100vw, 72vw" /></div>
      <div className="hero-image-fade" />
      <div className="hero-meta"><span><i /> SIGNAL FOUND / IDENTITY ARCHIVE</span><span>26° 12′ N — INDIA</span></div>
      <div className="hero-content">
        <p className="hero-kicker">FULL-STACK DEVELOPER <b>×</b> UI/UX DESIGNER</p>
        <h1>Ryan<br /><em>Joshi</em></h1>
        <p className="hero-statement">I build digital experiences where human curiosity meets engineered systems.</p>
        <div className="hero-actions"><a className="button-primary" href="#work">Explore the work <Arrow /></a><a className="button-quiet" href="#about">Read the signal <span>↓</span></a></div>
      </div>
      <div className="hero-foot"><span>THE HUMAN SIGNAL / 2026</span><span>SCROLL TO DECODE&nbsp; ↓</span><span>01 — 06</span></div>
      <span className="hero-coordinate coordinate-top">FIG. 001<br />SUBJECT / R. JOSHI</span>
      <span className="hero-coordinate coordinate-bottom">HUMAN FORM<br />DIGITAL MATTER</span>
    </section>

    <section className="about section-shell" id="about" data-reveal>
      <div className="section-id"><span>01 / THE PERSON</span><span>BEHIND THE INTERFACE</span></div>
      <div className="about-layout">
        <div className="about-portrait"><Image src="/images/ryan-candid.jpg" alt="Ryan Joshi smiling outdoors" fill sizes="(max-width: 700px) 80vw, 34vw" /><span>RYAN JOSHI / FIELD NOTES</span></div>
        <div className="about-copy"><p className="display-statement">Technology is a tool.<br /><em>People are the point.</em></p><p>I’m Ryan—a developer and designer interested in the full journey from a real problem to a useful product. I like understanding what people need, shaping an interface around it, and building the systems that make it work.</p><p>My interests cross full-stack engineering, user experience, artificial intelligence, and product development. I’m still learning, making, and finding better questions to ask.</p><a className="inline-link" href="https://www.linkedin.com/in/ryan-joshi-19b752321/" target="_blank" rel="noreferrer">PROFILE / LINKEDIN <Arrow /></a></div>
      </div>
      <div className="about-foot"><span>HUMAN CONTEXT / ALWAYS IN THE LOOP</span><span>01 — 06</span></div>
    </section>

    <section className="approach section-shell" id="approach" data-reveal>
      <div className="section-id"><span>02 / MY PRACTICE</span><span>THINK · SHAPE · BUILD</span></div>
      <h2 className="section-headline">One problem.<br /><em>Multiple points of view.</em></h2>
      <div className="practice-grid">
        <article><span className="practice-index">A / SYSTEMS</span><h3>Build the thing.</h3><p>Frontend to backend, I’m drawn to the pieces that turn an idea into a working application.</p><span className="practice-glyph glyph-system" aria-hidden="true">⌘</span></article>
        <article><span className="practice-index">B / EXPERIENCE</span><h3>Make it clear.</h3><p>I care about how a product feels to use: readable interfaces, useful feedback, and considered details.</p><span className="practice-glyph glyph-experience" aria-hidden="true">◉</span></article>
        <article><span className="practice-index">C / PURPOSE</span><h3>Solve the right thing.</h3><p>Good product work starts with understanding the person, the context, and the problem worth solving.</p><span className="practice-glyph glyph-purpose" aria-hidden="true">⌖</span></article>
      </div>
      <div className="capabilities"><span className="micro-label">CAPABILITY INDEX</span><div>{skillGroups.map(([label, value]) => <p key={label}><b>{label}</b><span>{value}</span></p>)}</div></div>
    </section>

    <section className="work section-shell" id="work" data-reveal>
      <div className="section-id"><span>03 / PROJECT LOG</span><span>SELECTED EXPERIMENTS & BUILDS</span></div>
      <div className="work-intro"><h2 className="section-headline">Ideas given<br /><em>a working form.</em></h2><p>Personal projects are how I explore a question, learn a system, and make an idea tangible.</p></div>
      <div className="project-list">{projects.map((project) => <article className="project-row" key={project.id}>
        <div className="project-index">{project.id}<span> / 04</span></div>
        <ProjectSignal shape={project.shape} />
        <div className="project-copy"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="project-stack">{project.stack}</div>
          {openProject === project.id && <p className="project-note">{project.note}</p>}
          <div className="project-actions"><button type="button" aria-expanded={openProject === project.id} onClick={() => setOpenProject(openProject === project.id ? null : project.id)}>{openProject === project.id ? 'CLOSE DETAILS −' : 'INSPECT BUILD +'}</button><a href={project.url} target="_blank" rel="noreferrer">OPEN REPOSITORY <Arrow /></a></div>
        </div>
      </article>)}</div>
      <a className="inline-link github-link" href="https://github.com/Ryan20060924" target="_blank" rel="noreferrer">ALL REPOSITORIES / GITHUB <Arrow /></a>
    </section>

    <section className="learning section-shell" id="learning" data-reveal>
      <div className="section-id"><span>04 / KNOWLEDGE FILES</span><span>LEARNING IN PROGRESS</span></div>
      <div className="learning-intro"><h2 className="section-headline">The next system<br /><em>is always out there.</em></h2><p>I learn through a mix of formal study and building. Recent explorations span generative AI, cloud platforms, and data analytics.</p></div>
      <div className="internship-row"><span className="internship-seal">AI<br /><i>×</i><br />CLOUD</span><div><span className="micro-label">PROGRAM COMPLETED / 25 JUN 2026</span><h3>Gen AI & Cloud Computing Internship</h3><p>AICTE × IBM SkillsBuild / BharatCares</p></div><span className="index-stamp">LEARNING<br />BY MAKING</span></div>
      <div className="credential-title"><h3>Certifications & learning</h3><span>11 COURSE & CREDENTIAL RECORDS</span></div>
      <div className="credential-list">{credentials.map((group, i) => <div className="credential-group" key={group.label}><div className="credential-group-name"><span>0{i + 1}</span><h4>{group.label}</h4></div><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>
    </section>

    <section className="future section-shell" data-reveal>
      <div className="section-id"><span>05 / FORWARD SIGNAL</span><span>WHERE I'M HEADING</span></div>
      <div className="future-layout"><div className="future-visual" aria-hidden="true"><div className="future-orbit orbit-a"/><div className="future-orbit orbit-b"/><span>∞</span><i>FUTURE STATE / OPEN</i></div><div><p className="micro-label">AN OPEN SYSTEM</p><h2 className="section-headline">I want to keep<br />moving <em>toward more.</em></h2><p className="future-copy">More kinds of problems. More thoughtful collaborators. More chances to see how strong products take shape. I’m especially curious about AI, full-stack development, and the decisions that make technology useful to people.</p><p className="future-copy">Over time, I hope to create products of my own—and learn what it takes to make them matter.</p></div></div>
    </section>

    <footer className="contact section-shell" id="contact" data-reveal>
      <div className="section-id"><span>06 / OPEN CHANNEL</span><span>OPPORTUNITY · COLLABORATION · CURIOSITY</span></div>
      <div className="contact-layout"><div><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><h2>Let's make<br /><em>something matter.</em></h2></div><div className="contact-copy"><p>Open to internships, development and design opportunities, AI projects, startup collaborations, and meeting people who care about what they build.</p><a className="contact-cta" href="https://www.linkedin.com/in/ryan-joshi-19b752321/" target="_blank" rel="noreferrer">START A CONVERSATION <Arrow /></a><div className="social-list"><a href="https://github.com/Ryan20060924" target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href="https://www.instagram.com/ryanjoshi01/" target="_blank" rel="noreferrer">INSTAGRAM <Arrow /></a></div></div></div>
      <div className="footer-line"><span>RYAN JOSHI / PERSONAL ARCHIVE</span><span>DESIGNED IN THE DARK · 2026</span><a href="#home">RETURN TO TOP ↑</a></div>
    </footer>
  </main>;
}
