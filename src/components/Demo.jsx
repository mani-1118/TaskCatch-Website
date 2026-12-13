import { useState } from 'react';
import { Play, ExternalLink as Out } from 'lucide-react';
import { Head, ExternalLink } from './Common.jsx';
import { links } from '../content.js';

export default function Demo() {
  const [play, setPlay] = useState(false);
  return (
    <section id="demo" className="wrap section">
      <Head title="Watch the demo">See the app running on a phone.</Head>
      <div className="video">
        {play ? (
          <iframe src={links.videoEmbed} title="TaskCatch demo video" allow="autoplay; fullscreen" />
        ) : (
          <button onClick={() => setPlay(true)}>
            <span><Play size={30} fill="currentColor" /></span>
            Play the demo video
          </button>
        )}
      </div>
      <p className="center">
        <ExternalLink className="text-link" href={links.video}>Open the video in Google Drive <Out size={15} /></ExternalLink>
      </p>
    </section>
  );
}
