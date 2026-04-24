'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 4.5, duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-3"
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, #4444ff, #8844ff)',
            boxShadow: '0 0 15px rgba(68,68,255,0.5)',
          }}
        >
          DS
        </div>
        <span className="text-white font-semibold tracking-wide hidden sm:block">
          Devansh Singh
        </span>
      </motion.div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white transition-all"
          style={{
            background: 'linear-gradient(135deg, #4444ff, #8844ff)',
            boxShadow: '0 0 20px rgba(68,68,255,0.3)',
          }}
        >
          <Download size={14} />
          Resume
        </motion.a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 glass p-4 flex flex-col gap-3 mt-2 mx-4 rounded-xl"
          >
            {['About', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                className="text-left text-white text-sm py-2 px-3 rounded-lg hover:bg-white/10 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </button>
            ))}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 text-sm text-white py-2 px-3 rounded-lg"
              style={{ background: 'linear-gradient(135deg, #4444ff, #8844ff)' }}
            >
              <Download size={14} />
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
