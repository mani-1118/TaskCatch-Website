import { Head, Icon } from './Common.jsx';
import { features } from '../content.js';

export default function Features() {
  return (
    <section id="features" className="band">
      <div className="wrap section">
        <Head title="What the app does">Everything listed here is built into the Android app.</Head>
        <ul className="features">
          {features.map((f) => (
            <li key={f.title} className={f.wide ? 'card wide' : 'card'}>
              <span className="icon"><Icon name={f.icon} size={22} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
