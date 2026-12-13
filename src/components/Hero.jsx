import { Download, Play, Check } from 'lucide-react';
import { Phone, ExternalLink } from './Common.jsx';
import { links } from '../content.js';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1>Never Miss a Commitment.</h1>
          <p className="lead">TaskCatch finds the tasks hiding in your message notifications and turns them into reminders, only after you say yes.</p>
          <div className="actions">
            <ExternalLink className="btn primary" href={links.apk}><Download size={19} />Download APK</ExternalLink>
            <a className="btn ghost" href="#demo"><Play size={18} />Watch Demo</a>
          </div>
          <p className="note">For Android 8.0 and later. The app works offline.</p>
        </div>

        <div className="hero-visual">
          <Phone src="dashboard" w={720} h={1496} eager alt="TaskCatch dashboard listing captured tasks with priority, date and source app" />
          <figure className="catch">
            <p className="bubble">Please submit the <mark>lab record</mark> <mark>tomorrow at 5PM</mark>. It is <mark>urgent</mark></p>
            <div className="caught">
              <span className="tick"><Check size={16} strokeWidth={3} /></span>
              <div><strong>Submit the lab record</strong><small>Dec 14, 2026 at 17:00</small></div>
            </div>
            <figcaption>A real message and the task TaskCatch made from it</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
