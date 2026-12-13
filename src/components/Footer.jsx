import { Logo, ExternalLink } from './Common.jsx';
import { nav, links } from '../content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>An offline Android task scheduler that understands your message notifications.</p>
        </div>
        <nav aria-label="Footer">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div>
          <ExternalLink href={links.github}>Source code on GitHub</ExternalLink>
          <ExternalLink href={links.apk}>Download APK</ExternalLink>
          <ExternalLink href={links.video}>Demo video</ExternalLink>
        </div>
      </div>
    </footer>
  );
}
