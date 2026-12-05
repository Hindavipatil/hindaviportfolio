"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const achievements = [
  {
    icon: "🏆",
    title: "Code-A-Thon 2.0 Hackathon",
    subtitle: "Selected Participant",
    description:
      "Selected to participate in the Code-A-Thon 2.0 hackathon, competing with top developers in building innovative tech solutions under time pressure.",
    year: "2024",
  },
  {
    icon: "🎤",
    title: "PPT Round Champion",
    subtitle: "Cleared PPT Round",
    description:
      "Successfully cleared the PPT (Presentation) round by presenting a well-structured project proposal with clear technical depth and innovation.",
    year: "2024",
  },
  {
    icon: "🎯",
    title: "Presentation Round",
    subtitle: "Cleared Final Round",
    description:
      "Delivered a compelling final presentation showcasing the project's impact, technical architecture, and business potential to a panel of judges.",
    year: "2024",
  },
];

const certifications = [
  { icon: "🐍", title: "Python Developer Internship",    issuer: "Pythonic Labs",        year: "2025", link: "/python_dev_cert.pdf" },
  { icon: "🌐", title: "Django Developer Internship",    issuer: "Pythonic Labs",        year: "2025", link: "/django_dev_cert.pdf" },
  { icon: "⚛️", title: "MERN Full Stack Internship",     issuer: "Mernix Consulting",    year: "2025", link: "/mern_dev_cert.pdf" },
  { icon: "⚙️", title: "Python Automation Internship",   issuer: "Pythonic Labs",        year: "2025", link: "/python_automation_cert.pdf" },
  { icon: "✨", title: "GenAI & AI Automations",         issuer: "Kamal Classes Thane",  year: "2026", link: "/genai_cert.jpg" },
];

export default function Achievements() {
  const ref     = useRef(null);
  const certRef = useRef(null);
  const isInView    = useInView(ref,     { once: true, margin: "-100px" });
  const certInView  = useInView(certRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* Achievements */}
      <section
        id="achievements"
        className="py-28 px-4 lg:px-16"
        style={{ background: "#0d0520" }}
      >
        <div className="max-w-[1280px] mx-auto" ref={ref}>
          <div className="text-center mb-16">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Milestones
            </motion.p>
            <div className="purple-divider mx-auto" />
            <motion.h2
              className="section-heading"
              style={{ display: "inline-block" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Achievements &{" "}
              <span style={{ color: "#a855f7", fontStyle: "italic" }}>Awards</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                className="dark-card text-center flex flex-col items-center p-8"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <span className="text-5xl mb-6 block">{item.icon}</span>
                <span
                  className="text-xs font-bold tracking-widest uppercase font-mono px-4 py-1 rounded-full inline-block mb-4"
                  style={{ border: "1px solid rgba(168,85,247,0.4)", color: "#c084fc" }}
                >
                  {item.year}
                </span>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-eb-garamond),serif", color: "#fff" }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-semibold mb-4 text-sm uppercase tracking-wider font-mono"
                  style={{ color: "#a855f7" }}
                >
                  {item.subtitle}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="py-28 px-4 lg:px-16"
        style={{
          background: "linear-gradient(180deg,#130a2e 0%,#0d0520 100%)",
          borderTop: "1px solid rgba(168,85,247,0.15)",
        }}
      >
        <div className="max-w-[1280px] mx-auto" ref={certRef}>
          <div className="text-center mb-16">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              animate={certInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Credentials
            </motion.p>
            <div className="purple-divider mx-auto" />
            <motion.h2
              className="section-heading"
              style={{ display: "inline-block" }}
              initial={{ opacity: 0, y: 20 }}
              animate={certInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span style={{ color: "#a855f7", fontStyle: "italic" }}>Certifications</span>
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                className="dark-card text-center flex flex-col justify-between p-6"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={certInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div>
                  <span className="text-4xl mb-4 block">{cert.icon}</span>
                  <h3
                    className="text-sm font-bold mb-2"
                    style={{ fontFamily: "var(--font-eb-garamond),serif", color: "#fff" }}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {cert.issuer}
                  </p>
                  <span
                    className="text-xs font-bold font-mono px-3 py-1 rounded-full inline-block"
                    style={{ border: "1px solid rgba(168,85,247,0.35)", color: "#c084fc" }}
                  >
                    {cert.year}
                  </span>
                </div>
                <div className="mt-6">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-purple text-xs py-2 px-4"
                    style={{ fontSize: "0.75rem", padding: "0.4rem 1rem" }}
                  >
                    View
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
