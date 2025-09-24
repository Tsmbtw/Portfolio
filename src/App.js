import { useEffect } from 'react';
import { useState } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    AOS.refresh();
  }, [darkMode]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-gray-100 text-gray-900 dark:bg-dark dark:text-gray-100 min-h-screen transition-colors duration-300">
        <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

export default App;
