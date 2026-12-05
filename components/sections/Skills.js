"use client";

import { motion } from "framer-motion";

const skills = [
  {
    icon: "🐍",
    name: "Python",
    description: "Core language for all projects",
    category: "Language",
  },
  {
    icon: "🌐",
    name: "Django & REST APIs",
    description: "Backend web framework",
    category: "Backend",
  },
  {
    icon: "🤖",
    name: "Machine Learning",
    description: "scikit-learn, pandas, numpy",
    category: "Data Science",
  },
  {
    icon: "🧠",
    name: "NLP",
    description: "NLTK, spaCy, transformers",
    category: "AI",
  },
  {
    icon: "⚗️",
    name: "Flask",
    description: "Lightweight web apps",
    category: "Backend",
  },
  {
    icon: "⚙️",
    name: "Automation",
    description: "Scripting & task automation",
    category: "Tools",
  },
  {
    icon: "🎨",
    name: "HTML & CSS",
    description: "Responsive web design",
    category: "Frontend",
  },
  {
    icon: "✨",
    name: "JavaScript",
    description: "Frontend interactivity",
    category: "Frontend",
  },
  {
    icon: "🔧",
    name: "Git & GitHub",
    description: "Version control & collaboration",
    category: "DevOps",
  },
  {
    icon: "🪄",
    name: "Generative AI",
    description: "LLMs, Prompt Engineering, RAG",
    category: "AI",
  },
  {
    icon: "☁️",
    name: "AWS",
    description: "Cloud infrastructure & deployment",
    category: "Cloud",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-5 lg:px-16"
      style={{ background: "linear-gradient(180deg, #130a2e 0%, #0d0520 100%)" }}
    >
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Text & Heading */}
        <div className="lg:col-span-4">
          <p className="section-label">Technical Arsenal</p>
          <div className="purple-divider" />
          <h2 className="section-heading mb-6 text-white">Tools &amp; Technologies</h2>
          <p
            className="text-base md:text-lg leading-relaxed mb-8"
            style={{ color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-hanken-grotesk)" }}
          >
            I leverage a specialized tech stack focusing on <span className="text-white font-bold">Python</span>, <span className="text-white font-bold">AI/ML</span>, and modern backend systems. From orchestrating AWS cloud services to building intelligent agentic workflows, these are the tools I rely on daily.
          </p>
          <a
            href="#work"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-widest text-white transition-all hover:text-amber-300"
            style={{ borderBottom: "2px solid #ffffff", paddingBottom: "4px" }}
          >
            See them in action →
          </a>
        </div>

        {/* Right Column: Skills Grid */}
        <div className="lg:col-span-8">
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{
              background: "rgba(26,15,53,0.6)",
              border: "1px solid rgba(168,85,247,0.25)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="rounded-xl p-4 cursor-default group transition-all duration-300"
                  style={{
                    background: "rgba(13,5,32,0.65)",
                    border: "1px solid rgba(168,85,247,0.18)",
                  }}
                  whileHover={{
                    y: -3,
                    borderColor: "rgba(168,85,247,0.6)",
                    background: "rgba(168,85,247,0.12)",
                    boxShadow: "0 6px 20px rgba(168,85,247,0.15)",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl select-none">{skill.icon}</span>
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full text-white"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    >
                      {skill.category}
                    </span>
                  </div>
                  <div
                    className="font-bold text-base mb-1 text-white"
                    style={{
                      fontFamily: "var(--font-eb-garamond), serif",
                    }}
                  >
                    {skill.name}
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: "rgba(255,255,255,0.72)",
                      fontFamily: "var(--font-hanken-grotesk)",
                    }}
                  >
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
