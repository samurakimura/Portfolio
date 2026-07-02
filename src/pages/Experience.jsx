import React from 'react';
import Shuffle from '../components/Shuffle.jsx';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data.js';

const skills = [
  'JavaScript', 'React', 'Node.js', 'PHP', 'Python', 'Java', 'C#', 'VB.NET',
  'SQL / PostgreSQL', 'Git'
];

const dotColors = ['bg-coral', 'bg-violet', 'bg-lime', 'bg-coral'];

const Experience = () => (
  <div className="max-w-6xl mx-auto px-6 pt-36 pb-24">
    <p className="eyebrow text-violet mb-4">Experience</p>
    <Shuffle
      text="Timeline"
      tag="h1"
      className="font-display italic text-5xl md:text-6xl text-ink block mb-16"
      textAlign="left"
      shuffleDirection="left"
      duration={0.35}
    />

    <div className="grid md:grid-cols-[1fr_2fr] gap-16">
      <Reveal>
        <p className="eyebrow text-inkSoft mb-4">Stack</p>
        <div className="flex flex-wrap gap-2">
          {skills.map(s => (
            <span key={s} className="eyebrow text-xs bg-white shadow-soft rounded-full px-3 py-1.5 text-ink/80">
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="relative pl-8 border-l-2 border-line space-y-12">
        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.06}>
            <div className="relative">
              <span className={`absolute -left-[35px] top-1.5 w-3 h-3 rounded-full ${dotColors[i % dotColors.length]} shadow-soft`} />
              <p className="eyebrow text-inkSoft mb-1">{e.period}</p>
              <h3 className="font-display italic text-2xl text-ink">{e.role}</h3>
              <p className="text-sm text-violet mb-3">{e.org}</p>
              <ul className="space-y-1.5">
                {e.points.map(pt => (
                  <li key={pt} className="text-sm text-ink/75 leading-relaxed flex gap-2">
                    <span className="text-coral">›</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

export default Experience;
