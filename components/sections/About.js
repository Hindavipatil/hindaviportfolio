"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="py-32 px-5 lg:px-16" style={{ background: "#0d0520" }}>
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <p className="section-label">Who I Am</p>
            <div className="purple-divider" />
            <h2 className="section-heading text-white">About Me</h2>
            <p
              className="text-lg md:text-xl leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-hanken-grotesk)" }}
            >
              I am a passionate <span className="text-white font-bold">Python Full-Stack Developer</span> and <span className="text-white font-bold">Machine Learning</span> enthusiast dedicated to building intelligent systems. My approach combines rigorous backend architecture with intuitive, user-centric interfaces.
            </p>
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-hanken-grotesk)" }}
            >
              With a solid foundation in modern web frameworks and deep hands-on expertise in <span className="text-white font-bold">Generative AI</span>, I create digital experiences that are not only functional but resilient, scalable, and beautifully engineered.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="dark-card p-8 md:p-12 h-full flex flex-col justify-center border border-white/20 shadow-lg">
              <h3
                className="font-mono text-xs font-bold uppercase tracking-widest mb-8 pb-4 flex items-center justify-between text-white"
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <span>Core Roles</span>
                <span className="text-[10px] text-amber-300 font-normal">Specialized Focus</span>
              </h3>
              <ul className="space-y-7">
                {[
                  {
                    icon: "code_blocks",
                    title: "Full-Stack Development",
                    desc: "Architecting scalable applications using Next.js, React, and robust Python backends.",
                    accent: "from-white/10 to-white/5",
                    border: "rgba(255,255,255,0.2)",
                    iconColor: "#ffffff",
                  },
                  {
                    icon: "psychology",
                    title: "AI & Machine Learning",
                    desc: "Integrating LLMs, computer vision, and predictive models into production environments.",
                    accent: "from-amber-500/20 to-amber-600/10",
                    border: "rgba(245,158,11,0.3)",
                    iconColor: "#fbbf24",
                  },
                  {
                    icon: "design_services",
                    title: "Systems Architecture",
                    desc: "Designing databases and APIs that prioritize performance, security, and developer experience.",
                    accent: "from-white/10 to-white/5",
                    border: "rgba(255,255,255,0.2)",
                    iconColor: "#ffffff",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4 group">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br ${item.accent} transition-transform duration-300 group-hover:scale-110`}
                      style={{ border: `1px solid ${item.border}` }}
                    >
                      <span
                        className="material-symbols-outlined text-xl"
                        style={{ color: item.iconColor }}
                      >
                        {item.icon}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-white transition-colors">
                        {item.title}
                      </h4>
                      <p style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.95rem" }}>
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
