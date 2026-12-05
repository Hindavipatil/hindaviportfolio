"use client";

import { motion } from "framer-motion";

const projects = [
  {
    icon: "📞",
    title: "AI Resume-Based Interview Call Assistant",
    description:
      "AI automation system that parses candidate resumes, formulates targeted questions with Generative AI, and conducts automated voice screening calls via n8n and Vapi.",
    category: "GenAI",
    tags: ["n8n", "Vapi", "Generative AI", "Google Sheets", "Automation"],
  },
  {
    icon: "🏥",
    title: "Diabetes Prediction System",
    description:
      "Machine learning diagnostic tool built with Flask. Evaluates clinical health metrics to provide early diabetes predictions, real-time risk scores, and data visualizations.",
    category: "Machine Learning",
    tags: ["Python", "Flask", "Machine Learning", "scikit-learn", "Pandas"],
  },
  {
    icon: "🗳️",
    title: "PollApp",
    description:
      "Full-stack polling web app built with Django. Enables authenticated users to create interactive polls, cast secure votes in real time, and monitor live statistical tallies.",
    category: "Full Stack",
    tags: ["Django", "Python", "SQLite", "HTML", "CSS", "PythonAnywhere"],
  },
  {
    icon: "🛡️",
    title: "ScamShield AI",
    description:
      "AI-powered web app detecting scams across messages, URLs, images, and voice inputs. Combines NLP risk analysis, OCR with Error Level Analysis (ELA), and spoken-content detection via Django and React.",
    category: "AI & NLP",
    tags: ["React", "Django", "Python", "NLP", "HTML", "CSS"],
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="py-32 px-5 lg:px-16"
      style={{ background: "#0d0520" }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Portfolio</p>
            <div className="purple-divider" />
            <h2 className="section-heading text-white" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>
              Selected Work
            </h2>
          </motion.div>
          <motion.div
            className="font-mono text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full text-white"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            2024 – 2026 PROD
          </motion.div>
        </div>

        {/* 2-Column Staggered (Up-Down) Layout */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-start md:pb-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${idx % 2 === 1 ? "md:translate-y-12" : ""}`}
            >
              <motion.div
                className="group cursor-pointer flex w-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
              >
                <div
                  className="rounded-2xl p-6 md:p-7 flex flex-col w-full transition-all duration-300 group-hover:-translate-y-1.5"
                  style={{
                    background: "rgba(26, 15, 53, 0.65)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  <div>
                    {/* Top Bar: Icon & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl select-none">{project.icon}</span>
                      <span
                        className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full text-white"
                        style={{
                          background: "rgba(255, 255, 255, 0.08)",
                          border: "1px solid rgba(255, 255, 255, 0.18)",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-2xl md:text-3xl font-bold mb-2.5 transition-colors leading-tight text-white group-hover:text-amber-200"
                      style={{ fontFamily: "var(--font-eb-garamond),serif" }}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-sm md:text-base leading-relaxed mb-4 text-white/80"
                      style={{ fontFamily: "var(--font-hanken-grotesk)" }}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-3.5 border-t border-white/10 mt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded-md text-white/90"
                        style={{
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
