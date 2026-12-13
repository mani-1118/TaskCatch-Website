import { Head } from './Common.jsx';

export default function About() {
  return (
    <section id="about" className="wrap section">
      <Head title="Why TaskCatch" />
      <div className="story">
        <article>
          <h3>The problem</h3>
          <p>Deadlines and requests arrive as ordinary chat messages. They sit among greetings, offers and alerts, get swiped away and are forgotten.</p>
        </article>
        <article>
          <h3>The solution</h3>
          <p>TaskCatch reads the notification preview, works out what is being asked and by when, and offers it to you as a task with a reminder.</p>
        </article>
        <article>
          <h3>What makes it different</h3>
          <p>There is nothing to retype. Messages are understood on the phone, the app has no internet permission, and nothing is scheduled without your approval.</p>
        </article>
      </div>
    </section>
  );
}
