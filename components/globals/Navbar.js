"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activePage = "home", onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    if (onNavigate) {
      onNavigate(id);
    }
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Top Bar ── */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center px-5 md:px-10 h-16">
        {/* Left: hamburger + name */}
        <div className="flex items-center">
          {/* Hamburger button in circle */}
          <button
            id="nav-hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="w-10 h-10 rounded-full bg-white flex flex-col items-center justify-center gap-[4px] hover:bg-white/85 transition-colors group cursor-pointer"
          >
            <span className="block w-5 h-[2px] bg-[#171525] rounded-full" />
            <span className="block w-5 h-[2px] bg-[#171525] rounded-full" />
            <span className="block w-5 h-[2px] bg-[#171525] rounded-full" />
          </button>
        </div>

        <span
          onClick={() => handleLinkClick("home")}
          className="absolute top-1/2 -translate-y-1/2 font-bold text-base md:text-lg tracking-wider text-white select-none cursor-pointer hover:opacity-80 transition-opacity"
          style={{
            left: "clamp(76px, 14vw, 220px)",
            letterSpacing: "0.08em",
          }}
        >
          HINDAVI PATIL
        </span>

        {/* Right: social icons */}
        <div
          className="absolute top-1/2 -translate-y-1/2 flex items-center gap-4"
          style={{ right: "clamp(20px, 9.2vw, 140px)" }}
        >
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/hindavi-patil-3b6844356"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-6 h-6 rounded-sm bg-[#0A66C2] flex items-center justify-center hover:scale-110 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM8 19H5V9h3v10zM6.5 7.74C5.53 7.74 4.75 6.95 4.75 6S5.53 4.26 6.5 4.26 8.25 5.05 8.25 6 7.47 7.74 6.5 7.74zM20 19h-3v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V19h-3V9h2.88v1.36h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59V19z"/>
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Hindavipatil"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>

          {/* Gmail */}
          <a
            href="mailto:patilhindavi2006@gmail.com"
            aria-label="Gmail"
            className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M24 5.46V18c0 1.1-.9 2-2 2H2C.9 20 0 19.1 0 18V5.46l12 7.27 12-7.27z" fill="#EA4335"/>
              <path d="M24 4c0-1.1-.9-2-2-2H2C.9 2 0 2.9 0 4v1.46l12 7.27 12-7.27V4z" fill="#FBBC05"/>
              <path d="M0 5.46V18c0 1.1.9 2 2 2h1V7.27L0 5.46z" fill="#34A853"/>
              <path d="M22 20h1c1.1 0 2-.9 2-2V5.46L21 7.27V20h1z" fill="#4285F4"/>
              <path d="M0 4v1.46l3 1.81V7.27L0 5.46V4z" fill="#34A853"/>
              <path d="M24 4v1.46l-3 1.81V7.27l3-1.81V4z" fill="#4285F4"/>
            </svg>
          </a>
        </div>
      </nav>

      {/* ── Sidebar Overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />

            {/* Sidebar */}
            <motion.aside
              key="sidebar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-full w-64 sm:w-72 z-[70] flex flex-col bg-white shadow-2xl"
              style={{ background: "#ffffff" }}
            >
              {/* Sidebar header */}
              <div className="flex items-center justify-between px-6 h-[72px] border-b border-gray-100">
                <span className="text-[#1d4ed8] font-black text-lg tracking-wider uppercase">Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-700 text-base font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Nav links centered with increased text size & blue color */}
              <nav className="flex flex-col justify-center items-center px-5 py-8 gap-4 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className={`text-xl sm:text-2xl font-bold tracking-tight text-center py-1.5 transition-all duration-200 cursor-pointer ${
                      activePage === link.id
                        ? "text-[#1d4ed8] scale-110 underline underline-offset-8"
                        : "text-[#2563eb] hover:text-[#1d4ed8] hover:scale-105"
                    }`}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>

              {/* Sidebar footer */}
              <div className="px-6 py-5 border-t border-gray-100 text-center">
                <p className="text-gray-400 text-[11px] font-mono tracking-widest uppercase">
                  Hindavi Patil © 2026
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
