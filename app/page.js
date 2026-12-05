"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/globals/Navbar";
import Chatbot from "@/components/globals/Chatbot";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";

const pageVariants = {
  home: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.04 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  about: {
    initial: { opacity: 0, y: 55 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -45 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  skills: {
    initial: { opacity: 0, x: -70 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 70 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  projects: {
    initial: { opacity: 0, y: -55 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 55 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  journey: {
    initial: { opacity: 0, x: 70 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -70 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  contact: {
    initial: { opacity: 0, scale: 0.92, y: 35 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.92, y: -35 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home() {
  const [activePage, setActivePage] = useState("home");

  const getPageFromHash = (hash) => {
    const clean = (hash || "").replace("#", "").toLowerCase();
    if (clean === "about") return "about";
    if (clean === "skills") return "skills";
    if (clean === "work" || clean === "projects") return "projects";
    if (clean === "journey") return "journey";
    if (clean === "contact") return "contact";
    return "home";
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const initial = getPageFromHash(window.location.hash);
      if (initial !== "home") {
        setActivePage(initial);
      }

      const handleHashChange = () => {
        const next = getPageFromHash(window.location.hash);
        setActivePage(next);
        window.scrollTo({ top: 0, behavior: "instant" });
      };

      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, []);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    if (typeof window !== "undefined") {
      window.location.hash = pageId === "home" ? "" : pageId;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "projects":
        return <Projects />;
      case "journey":
        return <Journey />;
      case "contact":
        return <Contact />;
      case "home":
      default:
        return <Hero />;
    }
  };

  const currentVariant = pageVariants[activePage] || pageVariants.home;

  return (
    <main className="min-h-screen bg-[#0d0520] text-white overflow-x-hidden flex flex-col justify-between">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={currentVariant.initial}
          animate={currentVariant.animate}
          exit={currentVariant.exit}
          transition={currentVariant.transition}
          className="flex-1 flex flex-col w-full"
        >
          <div className="flex-1 w-full">
            {renderPage()}
          </div>
        </motion.div>
      </AnimatePresence>

      <Chatbot />
    </main>
  );
}
