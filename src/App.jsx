import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Screens from './components/Screens.jsx';
import Demo from './components/Demo.jsx';
import Tech from './components/Tech.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Screens />
        <Demo />
        <Tech />
        <Download />
      </main>
      <Footer />
    </>
  );
}
