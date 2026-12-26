import React from 'react';
import { ArrowUpRight, BrainCircuit, Building2, Code2, GraduationCap, HeartPulse } from 'lucide-react';
import ImageSlot from './ImageSlot';

const Projects = () => {
  const projects = [
    { title: 'GenAI Testing Documentation System', image: 'project-genai.jpg', type: 'AI engineering', description: 'A MERN and Ollama platform that generates test documentation from source code, test cases, and logs.', technologies: ['MERN', 'Ollama', 'Test automation'], icon: BrainCircuit, tone: 'bg-sky-50 text-sky-700' },
    { title: 'Care and Cure Hospital App', image: 'project-hospital.jpg', type: 'Backend application', description: 'A hospital platform with doctor, patient, appointment, and billing modules built for structured healthcare workflows.', technologies: ['Java 17', 'Spring Boot', 'MySQL', 'Thymeleaf'], icon: HeartPulse, tone: 'bg-teal-50 text-teal-700' },
    { title: 'Alumni Association Platform', image: 'project-alumni.jpg', type: 'Community platform', description: 'A full-stack community experience for registration, donations, networking, and job listings.', technologies: ['MERN', 'Authentication', 'Community'], icon: GraduationCap, tone: 'bg-amber-50 text-amber-700' },
    { title: 'Hostel Leave Application System', image: 'project-hostel.jpg', type: 'Workflow application', description: 'A secure leave submission and tracking system with JWT authentication and clear student workflows.', technologies: ['MERN', 'JWT', 'MongoDB'], icon: Building2, tone: 'bg-orange-50 text-orange-700' },
    { title: 'Lanka Greenovation', image: 'project-lanka.jpg', type: 'E-commerce', description: 'An e-commerce platform for biotech products with product management and admin controls.', technologies: ['MERN', 'Admin tools', 'Product flows'], icon: Code2, tone: 'bg-cyan-50 text-cyan-700' },
  ];

  return (
    <section id="projects" className="systems-grid py-24">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">04 · Built systems</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">Products built around real workflows.</h2><p className="mt-5 text-lg leading-8 text-slate-600">From AI-assisted developer tools to healthcare, community, and commerce platforms, these projects reflect how I think about useful software.</p></div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, image, type, description, technologies, icon: Icon, tone }) => (
            <article key={title} className="hover-lift group flex min-h-[300px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-sky-200 hover:shadow-xl hover:shadow-slate-200/70">
              <ImageSlot
                file={image}
                alt={`${title} preview`}
                className="mb-6 aspect-video rounded-xl border border-slate-200"
                fallback={<div className={`flex h-full w-full flex-col items-center justify-center gap-2 ${tone}`}><Icon className="h-8 w-8" /><span className="text-xs font-medium">Screenshot coming soon</span></div>}
              />
              <div className="flex items-start justify-between"><div className={`rounded-xl p-3 ${tone}`}><Icon className="h-6 w-6" /></div><ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-600" /></div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{type}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{technologies.map((technology) => <span key={technology} className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">{technology}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center"><a href="https://github.com/Aathithya13" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700">View more on GitHub <ArrowUpRight className="h-4 w-4" /></a></div>
      </div>
    </section>
  );
};

export default Projects;
