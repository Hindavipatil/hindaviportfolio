"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Real portfolio knowledge base ──────────────────────────────────────────
const PORTFOLIO = {
  name: "Hindavi Patil",
  role: "Python Full-Stack Developer",
  tagline: "ML Enthusiast | AI Builder | Problem Solver",
  about:
    "Passionate about building intelligent systems using Python, Django, Machine Learning, NLP, Automation, and GenAI. Bridges the gap between intelligent algorithms and production-ready applications. Has built 10+ projects, worked with 15+ technologies, participated in 2+ hackathons, and holds 5+ certifications.",
  skills: [
    { name: "Python", level: "92%" },
    { name: "Django & REST APIs", level: "85%" },
    { name: "Machine Learning (scikit-learn, pandas, numpy)", level: "80%" },
    { name: "NLP (NLTK, spaCy, transformers)", level: "75%" },
    { name: "Flask", level: "78%" },
    { name: "Automation & Scripting", level: "85%" },
    { name: "HTML & CSS", level: "88%" },
    { name: "JavaScript", level: "72%" },
    { name: "Git & GitHub", level: "88%" },
    { name: "Generative AI (LLMs, Prompt Engineering, RAG)", level: "85%" },
    { name: "AWS (Cloud Infrastructure & Deployment)", level: "80%" },
  ],
  projects: [
    {
      title: "AI Resume-Based Interview Call Assistant (Featured)",
      description:
        "An AI-powered interview automation system that analyzes candidate resumes, generates personalized interview questions using Generative AI, and conducts automated voice interviews. Uses n8n for automation, Google Sheets for data management, and Vapi for AI-powered voice calls.",
      tech: ["n8n", "Vapi", "Generative AI", "Google Sheets", "Automation"],
    },
    {
      title: "Diabetes Prediction System",
      description:
        "An ML-powered Flask web app for early diabetes prediction with real-time predictions, confidence scores, and data visualization of risk factors.",
      tech: ["Python", "Flask", "Machine Learning", "scikit-learn", "Pandas"],
    },
    {
      title: "PollApp",
      description:
        "A Django-based web polling application with user authentication, poll management, secure voting, and live result tracking. Deployed on PythonAnywhere.",
      tech: ["Django", "Python", "SQLite", "HTML", "CSS", "PythonAnywhere"],
    },
    {
      title: "ScamShield AI",
      description:
        "An AI-powered web application for detecting scams across messages, URLs, images, and voice inputs. Implements NLP-based risk analysis, image scam detection using OCR and Error Level Analysis (ELA), and voice-based scam detection with a Django/Python backend and React interface.",
      tech: ["React", "Django", "Python", "NLP", "HTML", "CSS"],
    },
  ],
  experience: [
    "Python Developer Internship — Pythonic Labs (2025)",
    "Django Developer Internship — Pythonic Labs (2025)",
    "MERN Full Stack Internship — Mernix Consulting (2025)",
    "Python Automation Internship — Pythonic Labs (2025)",
    "GenAI & AI Automations — Kamal Classes Thane (2026)",
  ],
  certifications: [
    "Python Developer Internship — Pythonic Labs (2025)",
    "Django Developer Internship — Pythonic Labs (2025)",
    "MERN Full Stack Internship — Mernix Consulting (2025)",
    "Python Automation Internship — Pythonic Labs (2025)",
    "GenAI & AI Automations — Kamal Classes Thane (2026)",
  ],
  achievements: [
    "Selected Participant — Code-A-Thon 2.0 Hackathon (2024)",
    "Cleared PPT Round — Project Presentation Competition (2024)",
    "Cleared Final Presentation Round — Presented project to panel of judges (2024)",
  ],
  contact: {
    email: "patilhindavi2006@gmail.com",
    github: "https://github.com/Hindavipatil",
    linkedin: "https://www.linkedin.com/in/hindavi-patil-3b6844356",
    note: "Open to new opportunities! Use the Contact form on this page or reach out on LinkedIn/GitHub/Email.",
  },
};

// ── Keyword matcher ────────────────────────────────────────────────────────
function getBotResponse(text) {
  const t = text.toLowerCase();

  // Greetings — use regex word boundary so "hi" inside "Hindavi" doesn't trigger this
  if (/\b(hi|hello|hey|hii|howdy|sup)\b/.test(t) && !["hindavi", "tell me", "about", "who", "skill", "project", "cert", "contact", "experience"].some((w) => t.includes(w))) {
    return `Hi there! 👋 I'm Hindavi's portfolio assistant. Ask me about her skills, projects, experience, certifications, or how to contact her!`;
  }

  // About
  if (["who", "about", "yourself", "hindavi", "tell me"].some((w) => t.includes(w))) {
    return `👩‍💻 Hindavi Patil is a Python Full-Stack Developer and AI enthusiast from India.\n\n🎯 She specializes in:\n• Building intelligent systems with Python, Django & ML\n• Natural Language Processing (NLP) & Generative AI\n• Automation, REST APIs & Full-Stack Web Development\n\n📊 Quick stats:\n• 10+ Projects Built\n• 15+ Technologies mastered\n• 2+ Hackathons participated\n• 5+ Certifications earned\n\nShe bridges the gap between intelligent algorithms and production-ready applications. Currently open to new opportunities! 🚀`;
  }

  // Skills
  if (["skill", "tech", "stack", "know", "language", "tool", "framework", "what can"].some((w) => t.includes(w))) {
    const list = PORTFOLIO.skills.map((s) => `• ${s.name} (${s.level})`).join("\n");
    return `Here are Hindavi's technical skills:\n\n${list}`;
  }

  // Specific projects
  if (["interview", "ai call", "vapi", "n8n", "resume based"].some((w) => t.includes(w))) {
    const p = PORTFOLIO.projects[0];
    return `📌 ${p.title}\n\n${p.description}\n\nTech used: ${p.tech.join(", ")}`;
  }

  if (["diabetes", "prediction", "flask", "machine learning"].some((w) => t.includes(w))) {
    const p = PORTFOLIO.projects[1];
    return `📌 ${p.title}\n\n${p.description}\n\nTech used: ${p.tech.join(", ")}`;
  }

  if (["poll", "pollapp", "voting"].some((w) => t.includes(w))) {
    const p = PORTFOLIO.projects[2];
    return `📌 ${p.title}\n\n${p.description}\n\nTech used: ${p.tech.join(", ")}`;
  }

  if (["scam", "scamshield", "shield", "ocr", "ela", "phishing", "fraud", "react"].some((w) => t.includes(w))) {
    const p = PORTFOLIO.projects[3];
    return `📌 ${p.title}\n\n${p.description}\n\nTech used: ${p.tech.join(", ")}`;
  }

  // All projects
  if (["project", "built", "build", "app", "system", "show me", "what have"].some((w) => t.includes(w))) {
    const list = PORTFOLIO.projects
      .map((p) => `📌 ${p.title}\n   Tech: ${p.tech.join(", ")}`)
      .join("\n\n");
    return `Here are Hindavi's projects:\n\n${list}\n\nAsk me about any specific project for more details!`;
  }

  // Experience / Internship
  if (["experience", "intern", "work", "job", "career", "worked"].some((w) => t.includes(w))) {
    const list = PORTFOLIO.experience.map((e) => `• ${e}`).join("\n");
    return `Hindavi's internship & work experience:\n\n${list}`;
  }

  // Certifications
  if (["cert", "certif", "credential", "course", "qualif"].some((w) => t.includes(w))) {
    const list = PORTFOLIO.certifications.map((c) => `🎓 ${c}`).join("\n");
    return `Hindavi holds 5+ certifications:\n\n${list}`;
  }

  // Achievements
  if (["achiev", "hackathon", "award", "competition", "win", "milestone"].some((w) => t.includes(w))) {
    const list = PORTFOLIO.achievements.map((a) => `🏆 ${a}`).join("\n");
    return `Hindavi's achievements:\n\n${list}`;
  }

  // Contact
  if (["contact", "reach", "email", "hire", "linkedin", "github", "connect", "message"].some((w) => t.includes(w))) {
    return `Want to connect with Hindavi?\n\n✉️ Email: ${PORTFOLIO.contact.email}\n💼 LinkedIn: ${PORTFOLIO.contact.linkedin}\n🔗 GitHub: ${PORTFOLIO.contact.github}\n\n${PORTFOLIO.contact.note}`;
  }

  // Resume
  if (["resume", "cv", "download"].some((w) => t.includes(w))) {
    return `You can download Hindavi's resume from the About section! Just scroll up and click the "Download Resume" button. 📄`;
  }

  // GenAI
  if (["genai", "generative", "llm", "prompt", "rag", "ai", "artificial"].some((w) => t.includes(w))) {
    return `Hindavi has strong expertise in Generative AI — LLMs, Prompt Engineering, and RAG (Retrieval-Augmented Generation). She has a certification in GenAI & AI Automations from Kamal Classes Thane (2026). Her featured project uses Generative AI for automated interview calls!`;
  }

  return `Hmm, I didn't quite get that. Try asking about her skills, projects, experience, certifications, achievements, or contact info! 😊`;
}

// ── Component ──────────────────────────────────────────────────────────────
export default function Chatbot() {
  const INITIAL_MESSAGES = [
    {
      id: 1,
      sender: "bot",
      text: "Hi! 👋 I'm Hindavi's AI portfolio assistant. Ask me anything about her skills, projects, experience, or how to contact her!",
    },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const suggestions = [
    "Tell me about Hindavi",
    "What are her skills?",
    "Show me her projects",
    "Any certifications?",
    "How can I contact her?",
  ];

  const handleSend = (text) => {
    if (!text.trim() || isTyping) return;

    setMessages((prev) => [...prev, { id: Date.now(), sender: "user", text: text.trim() }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(text);
      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: "bot", text: response }]);
      setIsTyping(false);
    }, 900);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          setMessages(INITIAL_MESSAGES);
          setInput("");
          setIsTyping(false);
          setIsOpen(true);
        }}
        className={`fixed bottom-24 right-8 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-50 transition-all ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={{ backgroundColor: "#B35B3C", color: "white" }}
        aria-label="Open AI Chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-0 right-0 sm:bottom-24 sm:right-6 w-full sm:w-[380px] h-[100dvh] sm:h-[560px] bg-[#F4EEE6] sm:rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-[#292320]/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-[#292320] text-[#F4EEE6] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B35B3C] flex items-center justify-center font-bold text-white border-2 border-[#F4EEE6] text-sm">
                  HP
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight">Hindavi's AI Assistant</h3>
                  <p className="text-xs text-[#C78B61]">Ask me anything about her portfolio</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close Chat"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Message Area */}
            <div
              ref={scrollContainerRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 scrollbar-thin scrollbar-thumb-[#C78B61] scrollbar-track-transparent"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#B35B3C] text-white rounded-br-sm"
                        : "bg-white text-[#292320] rounded-bl-sm shadow-sm border border-gray-100"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#B35B3C] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#B35B3C] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#B35B3C] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {/* Suggestion chips — always visible */}
              {!isTyping && (
                <div className="mt-1">
                  <p className="text-xs text-[#8F6B6C] font-semibold mb-2 uppercase tracking-wider">Quick topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(s)}
                        className="text-xs bg-white border border-[#C78B61] text-[#B35B3C] px-3 py-1.5 rounded-full hover:bg-[#B35B3C] hover:text-white transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-gray-200 shrink-0 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about skills, projects, contact..."
                className="flex-1 bg-[#F4EEE6] border-none outline-none rounded-full px-4 py-2.5 text-sm text-[#292320] placeholder:text-gray-400"
              />
              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: "#B35B3C", color: "white" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
