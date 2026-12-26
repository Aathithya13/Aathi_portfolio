import React from 'react';
import { Award, Code2, Medal, Star, Trophy } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    { icon: Star, value: '5★', label: 'HackerRank Java Gold' },
    { icon: Code2, value: '270+', label: 'LeetCode problems' },
    { icon: Medal, value: '100+', label: 'GeeksforGeeks problems' },
    { icon: Trophy, value: 'Runner-up', label: 'Minitechnovision 2K25' },
    { icon: Award, value: '4th place', label: 'Top Coders event' },
    { icon: Award, value: 'ISTE', label: 'Best Student Award' },
  ];

  return (
    <section id="achievements" className="bg-white py-24">
      <div className="motion-reveal mx-auto max-w-6xl px-6">
        <div className="text-center"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">05 · Signals</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">Curiosity, measured in practice.</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">A track record of learning consistently, competing thoughtfully, and building a stronger technical foundation.</p></div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map(({ icon: Icon, value, label }) => <div key={label} className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-sky-200 hover:shadow-lg"><Icon className="h-6 w-6 text-amber-500" /><p className="mt-7 text-2xl font-semibold text-slate-900">{value}</p><p className="mt-1 text-sm font-medium text-slate-500">{label}</p></div>)}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
