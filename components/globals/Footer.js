"use client";

export default function Footer() {
  return (
    <footer
      className="py-7 px-5 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #130a2e 0%, #080212 100%)",
        borderTop: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <h2
            className="font-bold text-white text-xl md:text-2xl"
            style={{
              fontFamily: "var(--font-eb-garamond),serif",
            }}
          >
            Ready to work{" "}
            <span style={{ fontStyle: "italic" }}>together?</span>
          </h2>
        </div>

        <div className="flex flex-col sm:items-end items-center gap-2.5">
          <div className="flex gap-6">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/hindavi-patil-3b6844356" },
              { label: "GitHub",   href: "https://github.com/Hindavipatil" },
              { label: "Email",    href: "mailto:patilhindavi2006@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs sm:text-sm font-medium transition-colors text-white/70 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p
            className="font-mono text-[11px] uppercase tracking-widest text-center sm:text-right"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            © {new Date().getFullYear()} Hindavi Patil. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
