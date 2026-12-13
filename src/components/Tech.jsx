import { Head, Icon } from './Common.jsx';
import { tech } from '../content.js';

export default function Tech() {
  return (
    <section id="tech" className="band">
      <div className="wrap section">
        <Head title="Technology">Built natively for Android 8.0 (API 26) and later, targeting API 34.</Head>
        <ul className="tech">
          {tech.map((t) => (
            <li key={t.name}>
              <Icon name={t.icon} size={24} />
              <div><h3>{t.name}</h3><p>{t.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
