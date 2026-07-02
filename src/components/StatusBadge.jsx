import React from 'react';

const STATES = {
  live: { label: 'Live', dot: 'bg-lime', text: 'text-ink', bg: 'bg-limeSoft' },
  build: { label: 'In progress', dot: 'bg-coral', text: 'text-coral', bg: 'bg-coralSoft' },
  local: { label: 'Locally hosted', dot: 'bg-violet', text: 'text-violet', bg: 'bg-violetSoft' }
};

const StatusBadge = ({ state = 'live' }) => {
  const s = STATES[state] || STATES.live;
  return (
    <span className={`eyebrow inline-flex items-center gap-2 rounded-full px-3 py-1 ${s.bg} ${s.text}`}>
      <span className={`status-dot ${s.dot}`} />
      {s.label}
    </span>
  );
};

export default StatusBadge;
