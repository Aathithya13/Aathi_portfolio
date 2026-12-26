import React, { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'aathi22004@gmail.com', href: 'mailto:aathi22004@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 93429 46326', href: 'tel:+919342946326' },
    { icon: MapPin, label: 'Location', value: 'Tamil Nadu, India', href: '#contact' },
  ];

  return (
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div><p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">06 · Connect</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Let&apos;s build something dependable.</h2><p className="mt-6 text-lg leading-8 text-slate-400">I&apos;m open to conversations about software engineering roles, backend systems, AI-assisted workflows, and meaningful product work.</p><div className="mt-10 space-y-3">{contactInfo.map(({ icon: Icon, label, value, href }) => <a key={label} href={href} className="flex items-center gap-4 rounded-xl border border-slate-800 p-4 transition hover:border-sky-400/40 hover:bg-white/5"><Icon className="h-5 w-5 text-sky-300" /><span><span className="block text-xs uppercase tracking-[0.16em] text-slate-500">{label}</span><span className="mt-1 block font-medium text-slate-200">{value}</span></span></a>)}</div><div className="mt-8 flex gap-3"><a href="https://github.com/Aathithya13" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-slate-800 p-3 text-slate-400 transition hover:border-sky-400/40 hover:text-sky-300"><Github className="h-5 w-5" /></a><a href="https://www.linkedin.com/in/aathithya-m-78a919280" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-slate-800 p-3 text-slate-400 transition hover:border-sky-400/40 hover:text-sky-300"><Linkedin className="h-5 w-5" /></a></div></div>
          <div className="hover-lift rounded-3xl bg-white p-7 text-slate-900 shadow-2xl shadow-slate-950/30 md:p-9"><div className="flex items-start justify-between gap-5"><div><h3 className="text-2xl font-semibold">Send a message</h3><p className="mt-2 text-sm leading-6 text-slate-500">Tell me a little about what you&apos;re working on.</p></div><ArrowUpRight className="h-6 w-6 text-sky-600" /></div><form onSubmit={handleSubmit} className="mt-8 space-y-5"><div><label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">Name</label><input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="Your name" /></div><div><label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email</label><input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="you@example.com" /></div><div><label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">Message</label><textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="What would you like to discuss?" /></div><button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 font-semibold text-white transition hover:bg-slate-700"><Send className="h-5 w-5" /> Send message</button>{isSent && <p className="text-sm font-medium text-teal-700">Thanks for reaching out. I&apos;ll get back to you soon.</p>}</form></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
