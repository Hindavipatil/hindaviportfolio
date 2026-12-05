"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #130a2e 0%, #0d0520 100%)",
      }}
    >
      {/* ── Purple glow orbs ── */}
      <div
        className="absolute top-[-80px] left-[-60px] w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(120,40,220,0.45) 0%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />
      <div
        className="absolute bottom-[60px] left-[180px] w-[220px] h-[220px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(100,30,200,0.3) 0%, transparent 70%)",
          filter: "blur(8px)",
        }}
      />
      <div
        className="absolute top-[30%] right-[8%] w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(90,20,180,0.5) 0%, transparent 65%)",
          filter: "blur(16px)",
        }}
      />

      {/* ── Watermark text — animated sliding left ── */}
      <div
        className="absolute bottom-0 left-0 w-full select-none pointer-events-none overflow-hidden"
        style={{ lineHeight: 1 }}
      >
        <motion.div
          style={{ display: "flex", whiteSpace: "nowrap" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 12,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* Duplicated so it loops seamlessly */}
          {[...Array(2)].map((_, i) => (
            <span
              key={i}
              className="font-black uppercase tracking-tight"
              style={{
                fontSize: "clamp(90px, 18vw, 220px)",
                color: "rgba(255,255,255,0.045)",
                fontFamily: "var(--font-eb-garamond), serif",
                letterSpacing: "-0.02em",
                paddingRight: "4vw",
              }}
            >
              hindavi patil &nbsp;&nbsp;
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center px-6 md:px-12 lg:px-20 pt-16">
        <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[calc(100svh-64px)]">

          {/* Left — Text */}
          <div className="flex flex-col justify-center py-8 lg:py-10 lg:translate-y-[15px]">
            {/* Label Badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span
                className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-white"
              >
                HINDAVI PATIL — PORTFOLIO
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-black leading-[1.08] mb-6 text-white"
              style={{
                fontFamily: "var(--font-hanken-grotesk), sans-serif",
                fontSize: "clamp(34px, 4.3vw, 68px)",
                letterSpacing: "-0.04em",
              }}
            >
              <span className="text-white">
                AI Systems Builder
              </span>
              <br />
              <span className="text-white">
                Full-Stack Developer
              </span>
            </h1>

            {/* Tagline / Subtitle */}
            <p
              className="text-base md:text-lg mb-8 max-w-lg leading-relaxed text-white/90"
              style={{
                fontFamily: "var(--font-hanken-grotesk)",
              }}
            >
              Architecting intelligent AI workflows, automated voice agents, and robust full-stack applications with Python &amp; Generative AI.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white text-sm md:text-[15px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                style={{
                  fontFamily: "var(--font-hanken-grotesk)",
                  background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #c084fc 100%)",
                  boxShadow: "0 0 20px rgba(124, 58, 237, 0.4)",
                  border: "1px solid rgba(192, 132, 252, 0.4)",
                }}
              >
                See the Latest Works
                <span className="text-base">→</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-white text-sm md:text-[15px] transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-purple-400"
                style={{
                  fontFamily: "var(--font-hanken-grotesk)",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(168, 85, 247, 0.35)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="relative flex items-end justify-center py-8 lg:py-0">
            {/* Photo — transparent PNG, displays naturally on dark bg */}
            <div
              className="relative z-10 lg:translate-x-[8%] lg:translate-y-[28px]"
              style={{
                width: "min(95vw, 620px)",
                height: "min(max(520px, 130vw), calc(100svh - 60px), 750px)",
                marginLeft: "auto",
              }}
            >
              <img
                src="/profile.png?v=2"
                alt="Hindavi Patil"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "bottom center",
                  filter: "brightness(1.05) contrast(1.05)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
