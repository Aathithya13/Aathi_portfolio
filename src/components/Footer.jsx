import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-slate-800 bg-slate-950 py-8 text-slate-400">
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3"><Code2 className="h-6 w-6 text-sky-300" /><span className="font-semibold text-white">Aathithya M</span><span className="text-slate-600">·</span><span className="text-sm">Software Engineer</span></div>
      <div className="flex items-center gap-5 text-sm"><span>© {new Date().getFullYear()} Aathithya M</span><a href="#" className="inline-flex items-center gap-2 transition hover:text-white">Back to top <ArrowUp className="h-4 w-4" /></a></div>
    </div>
  </footer>
);

export default Footer;
