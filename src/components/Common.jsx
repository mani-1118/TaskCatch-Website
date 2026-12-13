import { BellRing, ScanText, ThumbsUp, Flag, AlarmClock, Repeat, MessageCircle, ListChecks, CalendarClock, Languages, Coffee, BrainCircuit, Database, ShieldCheck, FlaskConical } from 'lucide-react';

const icons = { BellRing, ScanText, ThumbsUp, Flag, AlarmClock, Repeat, MessageCircle, ListChecks, CalendarClock, Languages, Coffee, BrainCircuit, Database, ShieldCheck, FlaskConical };

export function Icon({ name, ...props }) {
  const C = icons[name];
  return <C aria-hidden="true" {...props} />;
}

export function Logo() {
  return (
    <a className="logo" href="#top">
      <img src="/favicon.svg" alt="" width="30" height="30" />
      TaskCatch
    </a>
  );
}

export function Phone({ src, alt, w, h, eager }) {
  return (
    <div className="phone">
      <img src={`/screens/${src}.webp`} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} />
    </div>
  );
}

export function ExternalLink({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function Head({ title, children }) {
  return (
    <header className="head">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}
