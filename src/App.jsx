import { MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Contact from './sections/Contact';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#080808] text-[#F5F5F5] relative">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />

        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Projects />
          {/* <Journey /> */}
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
