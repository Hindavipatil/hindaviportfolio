"use client";

import { motion } from "framer-motion";

const phases = [
  {
    phase: "Phase 1",
    title: "Python Foundations",
    icon: "🐍",
    description:
      "Started with Python fundamentals — variables, functions, OOP, data structures, file handling, and scripting. Built automation tools and CLI applications.",
    skills: ["Python Basics", "OOP", "File I/O", "Scripting", "CLI Tools"],
    color: "#f59e0b",
  },
  {
    phase: "Phase 2",
    title: "Web Development",
    icon: "🌐",
    description:
      "Expanded into web development with HTML, CSS, JavaScript, Flask, and Django. Built REST APIs, authentication systems, and full-stack applications.",
    skills: ["Django", "Flask", "REST APIs", "HTML/CSS", "JavaScript"],
    color: "#10b981",
  },
  {
    phase: "Phase 3",
    title: "Machine Learning",
    icon: "🤖",
    description:
      "Dived deep into ML — supervised/unsupervised learning, model training, feature engineering, and deploying models as web services.",
    skills: ["scikit-learn", "Pandas", "NumPy", "Model Deploy", "Data Viz"],
    color: "#eab308",
  },
  {
    phase: "Phase 4",
    title: "AI & NLP Projects",
    icon: "🧠",
    description:
      "Reached the frontier — building NLP pipelines, language models, automated voice interview systems, and participating in hackathons with AI-powered solutions.",
    skills: ["NLP", "NLTK", "Transformers", "AI Systems", "Hackathons"],
    color: "#f97316",
  },
  {
    phase: "Phase 5",
    title: "Generative AI",
    icon: "✨",
    description:
      "Harnessing LLMs, prompt engineering, Retrieval-Augmented Generation (RAG), and agentic workflows. Integrating APIs and building intelligent, autonomous applications.",
    skills: ["LLMs", "RAG", "Prompt Eng", "LangChain", "Agentic Systems"],
    color: "#fbbf24",
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-16 md:py-20 px-5 lg:px-16"
      style={{ background: "linear-gradient(180deg, #130a2e 0%, #0d0520 100%)" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Roadmap</p>
          <div className="purple-divider mx-auto" />
          <h2
            className="font-bold text-center mb-2 text-white"
            style={{
              fontFamily: "var(--font-eb-garamond),serif",
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
            }}
          >
            AI Developer Journey
          </h2>
          <p
            className="max-w-2xl mx-auto text-sm md:text-base"
            style={{
              color: "rgba(255,255,255,0.85)",
              fontFamily: "var(--font-hanken-grotesk)",
            }}
          >
            A visual roadmap of my evolution from Python fundamentals to AI-powered applications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-8 top-3 bottom-6 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(180deg, rgba(168,85,247,0.4) 0%, rgba(56,189,248,0.4) 25%, rgba(52,211,153,0.4) 50%, rgba(244,114,182,0.4) 75%, rgba(251,191,36,0.4) 100%)",
            }}
          />

          {phases.map((item, index) => (
            <motion.div
              key={index}
              className="relative pl-0 md:pl-20 mb-9 last:mb-0 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              {/* Timeline marker */}
              <div
                className="absolute left-8 -translate-x-1/2 top-2 w-3.5 h-3.5 rotate-45 hidden md:block transition-all duration-300 group-hover:scale-150"
                style={{
                  background: item.color,
                  boxShadow: `0 0 12px ${item.color}`,
                }}
              />

              <div className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-8 items-start">
                {/* Left: Phase and Title */}
                <div>
                  <div
                    className="font-mono text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5"
                    style={{ color: item.color }}
                  >
                    <span>{item.icon}</span>
                    <span>{item.phase}</span>
                  </div>
                  <h3
                    className="text-xl md:text-2xl font-bold leading-tight"
                    style={{ fontFamily: "var(--font-eb-garamond),serif", color: "#fff" }}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Right: Description and Skills */}
                <div>
                  <p
                    className="leading-relaxed mb-3 text-sm md:text-[15px]"
                    style={{
                      color: "rgba(255,255,255,0.72)",
                      fontFamily: "var(--font-hanken-grotesk)",
                    }}
                  >
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill, i) => (
                      <span key={i} className="skill-tag text-[11px] py-0.5 px-2.5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
