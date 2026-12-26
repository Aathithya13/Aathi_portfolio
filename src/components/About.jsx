import React from 'react';
import { Award, CalendarDays, GraduationCap, MapPin, Radio } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: CalendarDays, label: 'Experience', value: '1 year at HIVIEW AI Technologies' },
    { icon: Radio, label: 'Specialization', value: 'EDI translation, integrations & AI' },
    { icon: Award, label: 'Problem solving', value: '270+ LeetCode · 100+ GFG problems' },
  ];

  return (
    <section id="about" className="systems-grid py-24">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">01 · System profile</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">Engineering with context, not just code.</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">
              I build production-ready software for the moments where systems, people, and business data have to work together. At HIVIEW, I have worked end to end on an EDI platform, from React interfaces and Java microservices to Python AI services and operational reliability.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              My focus is turning complicated workflows into dependable products: clear configuration, useful automation, observable services, and interfaces that help teams act with confidence.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm font-medium text-slate-500">
              <MapPin className="h-5 w-5 text-teal-600" />
              Tamil Nadu, India
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, label, value }) => (
            <div key={label} className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-sky-200 hover:shadow-lg hover:shadow-slate-200/60">
              <Icon className="h-6 w-6 text-sky-600" />
              <p className="mt-6 text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-2 font-semibold leading-6 text-slate-900">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-slate-950 p-8 text-white md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-3 text-sky-300">
                <GraduationCap className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">Education</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold">B.E. Computer Science & Engineering</h3>
              <p className="mt-2 text-slate-400">Kamaraj College of Engineering & Technology · 2022 — 2026</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900 px-6 py-5 md:text-right">
              <p className="text-sm text-slate-400">Academic performance</p>
              <p className="mt-1 text-3xl font-semibold text-sky-300">CGPA 8.72</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
