import { Head } from './Common.jsx';
import { steps } from '../content.js';

export default function HowItWorks() {
  return (
    <section id="how" className="wrap section">
      <Head title="How it works">From a chat message to a reminder in five steps.</Head>
      <div className="how">
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
        <figure className="proof">
          <img src="/screens/approval.webp" width="720" height="1222" loading="lazy" alt="Android notification shade showing a WhatsApp message and the TaskCatch approval notification below it" />
          <figcaption>The message and the approval request, on a real phone. The sender's name is hidden.</figcaption>
        </figure>
      </div>
    </section>
  );
}
