import React from 'react';
import { Activity, ArrowUpRight, Briefcase, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const roles = [
    {
      title: 'Software Engineer · EDI Platform',
      company: 'HIVIEW AI TECHNOLOGIES LLP',
      period: 'Jul 2026 — Dec 2026',
      summary: 'Built and improved an end-to-end EDI platform across AI, translation, integrations, frontend experience, and reliability.',
      highlights: [
        'Built EDI Assist, an AI chat assistant with voice input, charts, platform guidance, and API or Snowflake data access across X12 and EDIFACT screens.',
        'Created an AI auto-reprocess pipeline for failed EDI documents and an AI recipe builder validated against unseen files.',
        'Developed EDI loader validation, new document types, recipe fixes for X12, EDIFACT, and SAP IDOC, and a feature flag for controlled rollout.',
        'Built industry configuration hierarchies, admin-only permissions, SFTP connection management, file-name patterns, and export flows.',
        'Delivered EDI Analytics, User Recipe, Recipe Refine Studio, and Default Recipe experiences in React and TypeScript.',
        'Improved reliability with connection and token fixes, Redis repair, Flyway migrations, report versioning, UTC handling, OpenTelemetry, metrics, and alerts.',
      ],
      technologies: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Python', 'MySQL', 'Redis', 'Snowflake'],
    },
    {
      title: 'Java Backend Developer Intern',
      company: 'HIVIEW AI TECHNOLOGIES LLP',
      period: 'Jan 2026 — Jun 2026',
      summary: 'Worked on Java and Spring Boot backend features, REST APIs, MySQL, debugging, and EDI workflow configuration.',
      highlights: ['Contributed to backend features for EDI workflows and supported debugging across API and data flows.', 'Built a strong foundation in production backend development, database work, and service configuration.'],
      technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    },
  ];

  return (
    <section id="experience" className="systems-grid py-24">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">03 · Production log</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">One year of building in production.</h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-teal-700"><Activity className="h-5 w-5" /> End-to-end ownership</div>
        </div>

        <div className="mt-14 space-y-8">
          {roles.map((role, index) => (
            <article key={role.title} className="hover-lift relative rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-10">
              <div className="absolute left-0 top-8 h-16 w-1 rounded-r-full bg-sky-400" />
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex items-center gap-3 text-sky-600"><Briefcase className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.16em]">{index === 0 ? 'Current role' : 'Earlier role'}</span></div>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-900">{role.title}</h3>
                  <p className="mt-2 font-medium text-slate-600">{role.company}</p>
                </div>
                <span className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200">{role.period}</span>
              </div>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">{role.summary}</p>
              <ul className="mt-7 grid gap-4 md:grid-cols-2">
                {role.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm leading-6 text-slate-600"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />{highlight}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">{role.technologies.map((technology) => <span key={technology} className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">{technology}</span>)}</div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div><p className="font-semibold text-slate-900">Earlier internships</p><p className="mt-1 text-sm text-slate-500">Infosys Springboard · KEVELL CORP · RECCSAR · Cisco Networking Virtual Internship</p></div>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-900">Start a conversation <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
