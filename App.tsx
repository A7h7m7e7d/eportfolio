import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Research from './components/Research';
import Contact from './components/Contact';

function App() {
  return (
    <div className="antialiased selection:bg-teal-200 selection:text-teal-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Research />
      </main>
      <Contact />
    </div>
  );
}

export default App;