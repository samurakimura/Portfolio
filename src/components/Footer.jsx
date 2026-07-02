import React from 'react';

const Footer = () => (
  <footer className="mt-24 bg-paper2/60">
    <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <p className="eyebrow text-inkSoft">© {new Date().getFullYear()} Samuel Kimura — built in Nairobi</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <a href="https://github.com/samurakimura" target="_blank" rel="noreferrer" className="eyebrow text-inkSoft hover:text-coral transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/samuel-kimura-11b291210" target="_blank" rel="noreferrer" className="eyebrow text-inkSoft hover:text-coral transition-colors">LinkedIn</a>
        <a href="https://wa.link/38fbrt" target="_blank" rel="noreferrer" className="eyebrow text-inkSoft hover:text-coral transition-colors">WhatsApp</a>
        <a href="mailto:samuelkimuramunyua302@gmail.com" className="eyebrow text-inkSoft hover:text-coral transition-colors">Email</a>
      </div>
    </div>
  </footer>
);

export default Footer;
