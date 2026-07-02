import React from 'react';
import Shuffle from '../components/Shuffle.jsx';
import AntigravityField from '../components/AntigravityField.jsx';
import Reveal from '../components/Reveal.jsx';

const channels = [
  { label: 'Email', value: 'samuelkimuramunyua302@gmail.com', href: 'mailto:samuelkimuramunyua302@gmail.com' },
  { label: 'Phone', value: '0114 896 969', href: 'tel:+254114896969' },
  { label: 'WhatsApp', value: 'wa.link/38fbrt', href: 'https://wa.link/38fbrt' },
  { label: 'GitHub', value: 'github.com/samurakimura', href: 'https://github.com/samurakimura' },
  { label: 'LinkedIn', value: 'in/samuel-kimura', href: 'https://www.linkedin.com/in/samuel-kimura-11b291210' }
];

const Contact = () => (
  <div className="relative">
    <div className="absolute inset-0 h-[60vh] pointer-events-none opacity-60">
      <AntigravityField
        count={110}
        magnetRadius={120}
        waveSpeed={0.3}
        waveAmplitude={18}
        particleSize={4}
        lerpSpeed={0.05}
        colors={['#FF5A36', '#7B5CFA', '#C6F135']}
        autoAnimate={true}
        particleVariance={1}
        rotationSpeed={0}
        depthFactor={0.8}
        pulseSpeed={1.6}
        particleShape="circle"
        fieldStrength={16}
      />
    </div>

    <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-24">
      <p className="eyebrow text-violet mb-4">Contact</p>
      <Shuffle
        text="Let's build something"
        tag="h1"
        className="font-display italic text-5xl md:text-7xl text-ink block mb-6"
        textAlign="left"
        shuffleDirection="down"
        duration={0.35}
      />
      <Reveal>
        <p className="text-inkSoft max-w-xl mb-16 text-lg">
          Currently looking for an IT / software internship, and open to freelance
          work. If you've got a real problem to solve, I'd like to hear it.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-4 max-w-3xl">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05}>
            <a
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group flex items-center justify-between rounded-2xl bg-white shadow-card hover:shadow-lift hover:-translate-y-0.5 transition-all px-5 py-4"
            >
              <div>
                <p className="eyebrow text-inkSoft mb-1">{c.label}</p>
                <p className="font-body font-semibold text-ink">{c.value}</p>
              </div>
              <span className="text-coral opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

export default Contact;
