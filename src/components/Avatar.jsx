import { useState } from 'react';

function getInitials(name) {
  return name
    .replace(/^(Dr\.|Prof\.|Ir\.)\s*/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Avatar({ src, name, sizeClass = 'h-16 w-16', textClass = 'text-lg' }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className={`${sizeClass} shrink-0 rounded-lg border border-slate-200 object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-chakramaya-navy font-bold text-white ${textClass}`}
    >
      {getInitials(name)}
    </div>
  );
}
