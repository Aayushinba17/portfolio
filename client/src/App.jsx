// App.jsx
// ─── Root component — composes all sections in order ─────────────────────────
// Adding a new section = import it here + add data to constants/data.js only.

import React from 'react';
import Navbar     from './components/Navbar/Navbar';
import Hero       from './components/Hero/Hero';
import About      from './components/About/About';
import Experience from './components/Experience/Experience';
import Projects   from './components/Projects/Projects';
import Contact    from './components/Contact/Contact';
import Footer     from './components/Footer/Footer';

import './styles/global.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
