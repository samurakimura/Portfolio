import React from 'react';
import { Link } from 'react-router-dom';
import Shuffle from '../components/Shuffle.jsx';
import AntigravityField from '../components/AntigravityField.jsx';
import Reveal from '../components/Reveal.jsx';
import headshot from '../assets/headshot.jpg';

const exploreLinks = [
  {
    to: '/systems',
    label: 'Systems',
    desc: "Everything I've built and shipped — live sites, local systems, and what's still in progress.",
    accent: 'coral'
  },
  {
    to: '/experience',
    label: 'Experience',
    desc: 'Internships, freelance work, and the stack I build with.',
    accent: 'violet'
  },
  {
    to: '/contact',
    label: 'Contact',
    desc: "Email, phone, WhatsApp — every way to reach me in one place.",
    accent: 'lime'
  }
];

const accentText = { coral: 'text-coral', violet: 'text-violet', lime: 'text-ink' };
const accentBg = { coral: 'bg-coralSoft', violet: 'bg-violetSoft', lime: 'bg-limeSoft' };

const Home = () => (
  <div>
    {/* HERO */}
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <AntigravityField
          count={160}
          magnetRadius={170}
          waveSpeed={0.35}
          waveAmplitude={24}
          particleSize={4.5}
          lerpSpeed={0.06}
          colors={['#FF5A36', '#7B5CFA', '#C6F135']}
          autoAnimate={true}
          particleVariance={1}
          rotationSpeed={0.4}
          depthFactor={1}
          pulseSpeed={1.3}
          particleShape="circle"
          fieldStrength={26}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full grid md:grid-cols-[1.3fr_1fr] gap-12 md:gap-8 items-center">
        <div>
          <Reveal>
            <span className="eyebrow inline-block bg-white shadow-soft text-ink rounded-full px-4 py-1.5 mb-8">
              Open to internships &amp; freelance work
            </span>
          </Reveal>

          <Shuffle
            text="Samuel Kimura"
            tag="h1"
            className="font-display italic font-normal text-6xl md:text-7xl lg:text-8xl text-ink block leading-[0.95]"
            textAlign="left"
            shuffleDirection="right"
            duration={0.4}
            shuffleTimes={2}
            animationMode="evenodd"
            stagger={0.03}
            triggerOnce={true}
            triggerOnHover={true}
            colorFrom="#7B5CFA"
            colorTo="#251F33"
          />

          <Reveal delay={0.15}>
            <p className="font-body text-lg md:text-xl text-inkSoft mt-6 max-w-xl">
              I build management systems and websites for real businesses —
              the kind of software people actually use every day, not just demos.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/systems"
                className="eyebrow bg-ink text-white px-7 py-3.5 rounded-full shadow-card hover:shadow-lift hover:-translate-y-0.5 transition-all"
              >
                See what I've built →
              </Link>
              <Link
                to="/contact"
                className="eyebrow bg-white text-ink px-7 py-3.5 rounded-full shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all"
              >
                Get in touch
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-16 flex items-center gap-2 text-inkSoft">
              <span className="animate-bounce text-lg">↓</span>
              <span className="eyebrow">Scroll — or jump straight to a page below</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto md:mx-0 w-56 sm:w-72 md:w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-coral/25 via-violet/20 to-lime/25 blur-2xl" />
            <img
              src={headshot}
              alt="Samuel Kimura"
              className="relative w-full aspect-[4/5] object-cover rounded-[2rem] shadow-lift"
            />
          </div>
        </Reveal>
      </div>
    </section>

    {/* QUICK FACTS */}
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
      {[
        { k: 'Based in', v: 'Nairobi, Kenya', c: 'text-coral' },
        { k: 'Focused on', v: 'Full-stack systems for real businesses', c: 'text-violet' },
        { k: 'Currently', v: 'Final-year diploma, PAU — grad. 2026', c: 'text-ink' }
      ].map((item, i) => (
        <Reveal key={item.k} delay={i * 0.08}>
          <p className={`eyebrow mb-2 ${item.c}`}>{item.k}</p>
          <p className="font-display italic text-2xl text-ink">{item.v}</p>
        </Reveal>
      ))}
    </section>

    {/* EXPLORE — clear pointers to the rest of the site */}
    <section className="max-w-6xl mx-auto px-6 py-20">
      <Reveal>
        <p className="eyebrow text-violet mb-2">Explore</p>
        <h2 className="font-display italic text-4xl md:text-5xl text-ink mb-10">Where to go next</h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {exploreLinks.map((l, i) => (
          <Reveal key={l.to} delay={i * 0.08}>
            <Link
              to={l.to}
              className="group flex flex-col justify-between h-full rounded-3xl bg-white shadow-card hover:shadow-lift hover:-translate-y-1.5 transition-all p-7"
            >
              <div>
                <span className={`eyebrow inline-block rounded-full px-3 py-1 mb-5 ${accentBg[l.accent]} ${accentText[l.accent]}`}>
                  {l.label}
                </span>
                <p className="text-sm text-ink/75 leading-relaxed">{l.desc}</p>
              </div>
              <span className="eyebrow text-ink mt-6 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Go to {l.label} <span>→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  </div>
);

export default Home;
