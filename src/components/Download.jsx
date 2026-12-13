import { Download as Dl } from 'lucide-react';
import { ExternalLink } from './Common.jsx';
import { links } from '../content.js';

export default function Download() {
  return (
    <section id="download" className="wrap section">
      <div className="get">
        <div>
          <h2>Get TaskCatch on your phone</h2>
          <p>TaskCatch is an Android app. It does not run in a browser or on iPhone, so open this page on an Android phone to install it.</p>
          <ExternalLink className="btn light" href={links.apk}><Dl size={19} />Download TaskCatch APK</ExternalLink>
        </div>
        <ol>
          <li>Download the APK from Google Drive.</li>
          <li>Open the file and allow installing from that app if Android asks. Play Protect may warn you because TaskCatch reads notifications.</li>
          <li>Register and save your recovery code.</li>
          <li>In Settings, turn on notification access. If Android says "Restricted setting", open App info, the three-dot menu, then Allow restricted settings.</li>
          <li>In Sources, tick the apps to watch.</li>
        </ol>
      </div>
    </section>
  );
}
