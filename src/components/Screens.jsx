import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Head, Phone } from './Common.jsx';
import { screens } from '../content.js';

export default function Screens() {
  const dialog = useRef(null);
  const [i, setI] = useState(0);
  const step = (d) => setI((n) => (n + d + screens.length) % screens.length);
  const show = (n) => { setI(n); dialog.current.showModal(); };
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };
  const s = screens[i];

  return (
    <section id="screens" className="band">
      <div className="wrap section">
        <Head title="TaskCatch in Action">Follow the app from creating an account to getting a reminder, taken on a real Android phone. Select one to enlarge it.</Head>
        <ul className="gallery">
          {screens.map((x, n) => (
            <li key={x.src}>
              <button onClick={() => show(n)} aria-label={`Enlarge: ${x.title}`}>
                <Phone {...x} alt={`${x.title} screen of TaskCatch`} />
              </button>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialog} className="lightbox" onKeyDown={onKey} onClick={(e) => e.target === dialog.current && dialog.current.close()} aria-label="TaskCatch in Action viewer">
        <div className="lb">
          <button className="round close" onClick={() => dialog.current.close()} aria-label="Close"><X /></button>
          <img src={`/screens/${s.src}.webp`} alt={`${s.title} screen of TaskCatch`} />
          <div className="lb-bar">
            <button className="round" onClick={() => step(-1)} aria-label="Previous screen"><ChevronLeft /></button>
            <p><strong>{s.title}</strong><span>{i + 1} of {screens.length}</span></p>
            <button className="round" onClick={() => step(1)} aria-label="Next screen"><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
