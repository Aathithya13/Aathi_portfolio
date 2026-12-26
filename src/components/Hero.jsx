import React from 'react';
import { Activity, ArrowDown, ArrowUpRight, BrainCircuit, Database, Github, Linkedin, Mail, Radio, Sparkles } from 'lucide-react';
import ImageSlot from './ImageSlot';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-shell systems-grid-dark relative overflow-hidden pt-32 text-white md:pt-40">
      <div className="hero-glow absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(14,165,233,0.2),transparent_32%),radial-gradient(circle_at_12%_70%,rgba(20,184,166,0.12),transparent_28%)]" />
      <div className="hero-orbit absolute right-[-8rem] top-24 h-72 w-72 rounded-full border border-sky-400/10 md:h-96 md:w-96" />
      <div className="hero-orbit hero-orbit-slow absolute right-[-3rem] top-48 h-56 w-56 rounded-full border border-teal-300/10 md:h-72 md:w-72" />

      <div className="motion-reveal relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:pb-32">
        <div>
          <div className="motion-reveal motion-delay-1 mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
            <span className="status-dot h-2 w-2 rounded-full bg-teal-300" />
            <span>Production systems · Online</span>
          </div>
          <h1 className="motion-reveal motion-delay-1 max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Designing the systems behind business-critical data.
          </h1>
          <p className="motion-reveal motion-delay-2 mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            I&apos;m Aathithya M, a Software Engineer working across Java, Spring Boot, React, Python, and AI to make EDI workflows easier to translate, operate, and trust.
          </p>
          <div className="motion-reveal motion-delay-2 mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 font-semibold text-slate-950 shadow-lg shadow-sky-950/30 transition hover:-translate-y-0.5 hover:bg-sky-300"
            >
              Let&apos;s connect
              <ArrowUpRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-white/5"
            >
              Inspect my experience
            </button>
          </div>
          <div className="motion-reveal motion-delay-3 mt-10 flex items-center gap-4 text-slate-400">
            <a href="https://github.com/Aathithya13" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-slate-800 p-3 transition hover:border-sky-400/50 hover:text-sky-300">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/aathithya-m-78a919280" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-slate-800 p-3 transition hover:border-sky-400/50 hover:text-sky-300">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:aathi22004@gmail.com" aria-label="Email" className="rounded-lg border border-slate-800 p-3 transition hover:border-sky-400/50 hover:text-sky-300">
              <Mail className="h-5 w-5" />
            </a>
            <span className="ml-2 text-sm">Tamil Nadu, India</span>
          </div>
        </div>

        <div className="motion-reveal motion-delay-2 float-card relative mx-auto w-full max-w-md lg:justify-self-end">
          <div className="absolute -inset-5 rounded-[2rem] border border-sky-300/10" />
          <div className="terminal-panel animated-border relative overflow-hidden rounded-[1.75rem] p-4">
            <div className="scan-line" aria-hidden="true" />
            <div className="flex items-center justify-between border-b panel-rule pb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <span className="flex items-center gap-2"><Activity className="h-4 w-4 text-teal-300" /> System profile</span>
              <span className="text-teal-300">v1.0</span>
            </div>
            <div className="flex items-center gap-4 border-b panel-rule py-6">
              <ImageSlot
                file="profile.jpg"
                alt="Aathithya M"
                className="h-32 w-32 shrink-0 rounded-2xl border border-sky-300/20 shadow-xl shadow-sky-950/40"
                fallback={<div className="flex h-full w-full items-center justify-center bg-sky-400 text-3xl font-semibold text-slate-950">AM</div>}
              />
              <div>
                <p className="text-xl font-semibold text-white">Aathithya M</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">Software Engineer<br />EDI platform & AI workflows</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-b panel-rule py-5 signal-pulse">
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/50 p-3"><Radio className="h-4 w-4 text-sky-300" /><p className="mt-3 text-xs text-slate-500">Protocols</p><p className="mt-1 text-sm font-semibold text-slate-200">X12 · EDIFACT</p></div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/50 p-3"><BrainCircuit className="h-4 w-4 text-teal-300" /><p className="mt-3 text-xs text-slate-500">Automation</p><p className="mt-1 text-sm font-semibold text-slate-200">AI-assisted</p></div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/50 p-3"><Database className="h-4 w-4 text-amber-300" /><p className="mt-3 text-xs text-slate-500">Backend</p><p className="mt-1 text-sm font-semibold text-slate-200">Spring Boot</p></div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/50 p-3"><Activity className="h-4 w-4 text-orange-300" /><p className="mt-3 text-xs text-slate-500">Observability</p><p className="mt-1 text-sm font-semibold text-slate-200">OpenTelemetry</p></div>
            </div>
            <div className="flex items-center justify-between pt-4 text-xs text-slate-500"><span>PROFILE / EDI PLATFORM</span><Sparkles className="h-4 w-4 text-sky-300" /></div>
          </div>
        </div>
      </div>

      <button onClick={scrollToAbout} aria-label="Scroll to about section" className="scroll-cue relative mx-auto mb-8 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
        <ArrowDown className="h-4 w-4" />
        Scroll to explore
      </button>
    </section>
  );
};

export default Hero;
