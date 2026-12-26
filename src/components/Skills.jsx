import React from 'react';
import { BrainCircuit, Code2, Database, GitBranch, Layers3, RadioTower } from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    { title: 'Languages', icon: Code2, skills: ['Java', 'Python', 'JavaScript', 'TypeScript'], tone: 'sky' },
    { title: 'Backend', icon: Layers3, skills: ['Spring Boot', 'Microservices', 'Hibernate', 'REST APIs', 'Node.js', 'Express.js'], tone: 'teal' },
    { title: 'EDI & Integrations', icon: RadioTower, skills: ['X12', 'EDIFACT', 'SAP IDOC', 'SFTP', 'AS2', 'Liquid'], tone: 'amber' },
    { title: 'Data & Reliability', icon: Database, skills: ['MySQL', 'Flyway', 'MongoDB', 'Redis', 'Snowflake', 'OpenTelemetry'], tone: 'orange' },
    { title: 'AI & Frontend', icon: BrainCircuit, skills: ['React', 'LLM assistants', 'AI auto-reprocessing', 'AI translation', 'Charts', 'Voice input'], tone: 'cyan' },
    { title: 'Tools', icon: GitBranch, skills: ['Git', 'Postman', 'Figma', 'Unit testing', 'Feature flags', 'Custom metrics'], tone: 'slate' },
  ];

  const toneStyles = {
    sky: 'bg-sky-50 text-sky-700 ring-sky-100',
    teal: 'bg-teal-50 text-teal-700 ring-teal-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
    orange: 'bg-orange-50 text-orange-700 ring-orange-100',
    cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  };

  return (
    <section id="skills" className="systems-grid py-24">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">02 · Stack map</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">The tools behind the work.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">A practical stack for shipping resilient applications, translating business data, and making complex systems easier to operate.</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, icon: Icon, skills, tone }) => (
            <div key={title} className="hover-lift rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/60">
              <div className={`inline-flex rounded-xl p-3 ring-1 ${toneStyles[tone]}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => <span key={skill} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-7">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Certifications & courses</h3>
            <span className="text-sm text-slate-500">Continuous learning</span>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {['Microsoft Azure Fundamentals', 'Infosys Springboard: DSA, Programming & Java Fundamentals', 'NPTEL: DSA using Java', 'Java Programming · Amphisoft', 'MERN Stack · VEI Technologies', 'Workshops: IoT; IoT & Robotics'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
