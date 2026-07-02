import React from 'react';
import Shuffle from '../components/Shuffle.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data.js';

const accents = ['coral', 'violet', 'lime', 'coral', 'violet'];

const Systems = () => (
  <div className="max-w-6xl mx-auto px-6 pt-36 pb-24">
    <p className="eyebrow text-violet mb-4">Systems</p>
    <Shuffle
      text="Things I've built and shipped"
      tag="h1"
      className="font-display italic text-5xl md:text-6xl text-ink block mb-4"
      textAlign="left"
      shuffleDirection="up"
      duration={0.35}
      shuffleTimes={1}
      animationMode="evenodd"
      stagger={0.02}
    />
    <p className="text-inkSoft max-w-2xl mb-16 text-lg">
      Mostly management systems — the unglamorous software a business actually
      runs on day to day. Some live in production, some run locally, one's
      still being built out.
    </p>

    <div className="space-y-6">
      {projects.map((p, i) => {
        const accent = accents[i % accents.length];
        return (
          <Reveal key={p.id} delay={i * 0.05}>
            <article className="rounded-3xl bg-white shadow-card hover:shadow-lift transition-shadow p-6 md:p-8 grid md:grid-cols-[auto_1fr] gap-6 md:gap-10">
              <div className={`font-display italic text-4xl text-${accent} md:w-16`}>
                {String(i + 1).padStart(2, '0')}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-4 mb-3">
                  <h2 className="font-display italic text-3xl text-ink">{p.name}</h2>
                  <StatusBadge state={p.state} />
                  <span className="eyebrow text-inkSoft">{p.year}</span>
                </div>
                <p className={`eyebrow text-${accent} mb-4`}>{p.tag}</p>
                <p className="text-ink/80 leading-relaxed mb-4">{p.summary}</p>

                {p.highlights.length > 0 && (
                  <ul className="space-y-1.5 mb-5">
                    {p.highlights.map(h => (
                      <li key={h} className="text-sm text-inkSoft flex gap-2">
                        <span className={`text-${accent}`}>›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {p.stack.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.stack.map(s => (
                      <span key={s} className="eyebrow text-xs bg-paper2 rounded-full px-3 py-1 text-inkSoft">
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {p.links.length > 0 && (
                  <div className="flex gap-6">
                    {p.links.map(l => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`eyebrow text-${accent} hover:text-ink transition-colors`}
                      >
                        {l.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  </div>
);

export default Systems;
