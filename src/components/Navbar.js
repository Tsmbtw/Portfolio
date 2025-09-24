import { useState } from 'react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-dark-light dark:bg-black/50 backdrop-blur-sm fixed w-full top-0 z-50 border-b border-dark-border">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-primary">Omar Hesham</h2>

        <button
          onClick={toggleDarkMode}
          className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          {darkMode ? '🔆' : '🌙'}
        </button>

        <button
          className="md:hidden text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <ul
          className={`md:flex md:items-center md:space-x-8 absolute md:static bg-dark dark:bg-black/90 md:bg-transparent w-full left-0 px-6 md:px-0 py-8 md:py-0 transition-all duration-300 ease-in-out ${
            menuOpen ? 'top-16 opacity-100' : 'top-[-200px] opacity-0'
          }`}
        >
          {['Home', 'About', 'Skills', 'Resume', 'Projects', 'Contact'].map((item) => (
            <li key={item} className="mb-4 md:mb-0">
              <a
                href={`#${item.toLowerCase()}`}
                className="text-lg hover:text-primary transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
