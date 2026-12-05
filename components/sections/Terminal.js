"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const VALID_COMMANDS = [
  "help", "about", "skills", "projects", 
  "ls projects/", "education", "certifications", "contact", 
  "whoami", "clear", "sudo hire-me", "sudo rm -rf"
];

export default function Terminal() {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [isBooting, setIsBooting] = useState(true);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Boot sequence commands
  const bootSequence = [
    { cmd: "npm run deploy:production", out: "> portfolio@3.0.0 deploy:production\n> next build && next export\n\ninfo  - Creating an optimized production build..." },
    { cmd: "clear", out: null },
    { cmd: "echo \"Ready for the next challenge...\"", out: "Ready for the next challenge..." },
    { cmd: "ls -la projects/active", out: "drwxr-xr-x  2 visitor visitor 4096 Jul  2 12:00 .\ndrwxr-xr-x  5 visitor visitor 4096 Jul  1 09:30 ..\n-rw-r--r--  1 visitor visitor 1024 Jul  2 11:45 AI_Agent.js\n-rw-r--r--  1 visitor visitor 2048 Jul  2 10:20 NextJS_Portfolio.tsx" },
    { cmd: "cat profile.json --detailed", out: "{\n  \"name\": \"Hindavi Patil\",\n  \"role\": \"Software Developer\",\n  \"status\": \"Open to opportunities\"\n}" },
    { cmd: "git log --oneline -n 5", out: "a1b2c3d (HEAD -> main) feat: added new interactive terminal\n8f9e0d1 fix: resolved hydration issues in ThemeProvider\ne4d5c6b style: updated to warm earthy color palette\n7a8b9c0 docs: updated README with project instructions\n1f2e3d4 init: initial portfolio commit" }
  ];

  // Auto-scroll down
  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, suggestions]);

  // Boot sequence animation
  useEffect(() => {
    let timeoutIds = [];
    
    const runBootSequence = async () => {
      let currentHistory = [
        { type: "output", text: "Welcome to the Portfolio CLI v3.0.0" },
        { type: "output", text: "Initializing new module... OK" }
      ];
      setHistory([...currentHistory]);
      
      let delay = 1000;

      for (let i = 0; i < bootSequence.length; i++) {
        const step = bootSequence[i];
        
        let typedCmd = "";
        for (let j = 0; j < step.cmd.length; j++) {
          delay += 40 + Math.random() * 60; // typing speed
          const tid = setTimeout(() => {
            typedCmd += step.cmd[j];
            const isTyping = currentHistory.length > 0 && currentHistory[currentHistory.length - 1].isTyping;
            if (isTyping) {
              currentHistory[currentHistory.length - 1].text = typedCmd;
            } else {
              currentHistory.push({ type: "input", text: typedCmd, isTyping: true });
            }
            setHistory([...currentHistory]);
          }, delay);
          timeoutIds.push(tid);
        }

        delay += 400; // wait before executing

        const tid = setTimeout(() => {
          if (currentHistory.length > 0 && currentHistory[currentHistory.length - 1].isTyping) {
            currentHistory[currentHistory.length - 1].isTyping = false;
          }
          if (step.cmd === "clear") {
            currentHistory = [];
          } else if (step.out) {
            currentHistory.push({ type: "output", text: step.out });
          }
          setHistory([...currentHistory]);
        }, delay);
        timeoutIds.push(tid);
        
        delay += 600; // wait before next command
      }
      
      const finalTid = setTimeout(() => {
        setIsBooting(false);
      }, delay);
      timeoutIds.push(finalTid);
    };

    runBootSequence();

    return () => {
      timeoutIds.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusInput = () => {
    if (!isBooting) {
      inputRef.current?.focus();
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const origTransition = el.style.transition;
      const origOutline = el.style.outline;
      el.style.transition = "outline 0.5s ease-in-out";
      el.style.outline = "2px solid var(--accent)";
      setTimeout(() => {
        el.style.outline = origOutline;
        setTimeout(() => { el.style.transition = origTransition; }, 500);
      }, 2000);
    }
  };

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    let newHistory = [...history, { type: "input", text: trimmed }];
    let output = "";
    
    setSuggestions([]);

    switch (trimmed.toLowerCase()) {
      case "help":
        output = `Available commands:

  about      - Tell me about Hindavi
  skills     - Show technical stack
  projects   - Show projects shipped
  contact    - Show contact details
  clear      - Clear screen history
  sudo rm -rf - Do not run this!`;
        break;
      case "about":
        output = "Navigating to About section...";
        scrollToSection("about");
        break;
      case "skills":
        output = "Navigating to Technical Skills section...";
        scrollToSection("skills");
        break;
      case "projects":
      case "ls projects/":
        output = "Navigating to Projects section...";
        scrollToSection("projects");
        break;
      case "education":
        output = "Navigating to Education section...";
        scrollToSection("journey");
        break;
      case "certifications":
        output = "Navigating to Certifications section...";
        scrollToSection("certifications");
        break;
      case "contact":
        output = "Navigating to Contact section...";
        scrollToSection("contact");
        break;
      case "whoami":
        output = "Hindavi Patil — Software Developer";
        break;
      case "sudo hire-me":
        output = `[sudo] password for visitor: *********
ACCESS GRANTED. 
Initializing hiring protocols...
Wow, you found the secret command! I'm currently open for new opportunities.
Let's build something amazing together! Drop me an email or use the contact form below.`;
        setTimeout(() => scrollToSection("contact"), 1500);
        break;
      case "sudo rm -rf":
        output = `visitor is not in the sudoers file. This incident will be reported.
Just kidding. Please don't delete my portfolio!`;
        break;
      case "clear":
        setHistory([]);
        setCommandHistory([trimmed, ...commandHistory]);
        setHistoryIndex(-1);
        return; // Early return to avoid pushing output
      default:
        const closest = VALID_COMMANDS.find(c => c.startsWith(trimmed.toLowerCase()) || c.includes(trimmed.toLowerCase()));
        if (closest) {
          output = `command not found: '${trimmed}'. Did you mean '${closest}'?`;
        } else {
          output = `command not found: '${trimmed}'. Type 'help' to see available commands.`;
        }
    }

    newHistory.push({ type: "output", text: output });
    setHistory(newHistory);
    
    // Update command history
    const newCmdHistory = [trimmed, ...commandHistory];
    setCommandHistory(newCmdHistory);
    setHistoryIndex(-1);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    if (val.trim()) {
      const matches = VALID_COMMANDS.filter(c => c.startsWith(val.toLowerCase()));
      setSuggestions(matches);
      setSelectedSuggestionIndex(0);
    } else {
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[selectedSuggestionIndex]);
        setSuggestions([]);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      // If suggestions are open and user presses Enter, maybe complete it or run it.
      // Usually Enter runs the command in terminals. Let's run it.
      handleCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedSuggestionIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
      } else if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedSuggestionIndex((prev) => (prev + 1) % suggestions.length);
      } else if (historyIndex > 0) {
        const prevIndex = historyIndex - 1;
        setHistoryIndex(prevIndex);
        setInput(commandHistory[prevIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <section className="py-28 px-6 sm:px-12 lg:px-16 w-full relative z-10" id="terminal" style={{ background: "linear-gradient(180deg,#130a2e 0%,#0d0520 100%)", borderTop: "1px solid rgba(168,85,247,0.15)" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
          <div className="mb-12 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-label"
          >
            CLI Interface
          </motion.p>
          <div className="purple-divider mx-auto" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-heading"
            style={{ display: "inline-block" }}
          >
            Developer <span style={{ color: "#ffffff", fontStyle: "italic" }}>Terminal</span>
          </motion.h2>
          <div className="h-0.5 w-24 mx-auto mb-6" style={{ background: "rgba(168,85,247,0.3)" }} />
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
            For command-line enthusiasts. Type commands directly or click the suggestion tags to explore my profile.
          </p>
        </div>

        <div 
          className="rounded-xl overflow-hidden flex flex-col mx-auto max-w-4xl"
          style={{ 
            backgroundColor: "#211D18", // Forest Deep
            border: "1px solid var(--border-strong)",
            height: "500px",
            boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)"
          }}
          onClick={focusInput}
        >
          {/* Header */}
          <div className="flex items-center px-4 py-3 border-b" style={{ backgroundColor: "#1a1612", borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="flex-1 text-center text-[#8A8A8A] text-xs font-mono tracking-wider font-semibold">
              hindavi@developer-shell:~
            </div>
          </div>

          {/* Body */}
          <div ref={scrollContainerRef} className="flex-1 p-5 overflow-y-auto font-mono text-sm sm:text-base scrollbar-thin scrollbar-thumb-[rgba(255,255,255,0.1)] scrollbar-track-transparent relative border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            {history.map((line, idx) => (
              <div key={idx} className="mb-2 whitespace-pre-wrap">
                {line.type === "input" ? (
                  <div className="flex">
                    <span style={{ color: "#d97706" }} className="mr-2 shrink-0">visitor@hindavi-portfolio:~$</span>
                    <span className="text-white opacity-90">
                      {line.text}
                      {line.isTyping && <span className="animate-pulse inline-block w-2 h-4 bg-[var(--surface)] ml-1 align-middle"></span>}
                    </span>
                  </div>
                ) : (
                  <div className="text-gray-400 pl-0 mt-1 opacity-80">
                    {line.text}
                  </div>
                )}
              </div>
            ))}
            
            {!isBooting && (
              <div className="flex items-center mt-2 relative">
                <span style={{ color: "#d97706" }} className="mr-2 shrink-0">visitor@hindavi-portfolio:~$</span>
                
                <div className="flex-1 relative">
                  {!input && (
                    <span className="absolute left-0 top-0 text-gray-500 pointer-events-none whitespace-nowrap overflow-hidden text-ellipsis w-full opacity-60">
                      Type &apos;help&apos; or try: about, skills, projects, contact...
                    </span>
                  )}
                  
                  {suggestions.length > 0 && (
                    <div className="absolute left-0 bottom-full mb-2 bg-[#2D2D2D] border border-[rgba(255,255,255,0.1)] rounded shadow-lg overflow-hidden z-20 min-w-[150px]">
                      {suggestions.map((s, i) => (
                        <div 
                          key={s} 
                          className={`px-3 py-1 cursor-pointer font-mono text-sm ${i === selectedSuggestionIndex ? "bg-[#d97706] text-white" : "text-gray-300 hover:bg-[#404040]"}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setInput(s);
                            setSuggestions([]);
                            inputRef.current?.focus();
                          }}
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  )}

                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-transparent border-none outline-none text-white font-mono relative z-10"
                    autoComplete="off"
                    spellCheck="false"
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Quick Commands Footer */}
          {!isBooting && (
            <div className="p-4 font-mono text-xs text-[#8A8A8A] flex flex-col sm:flex-row sm:items-center gap-3 shrink-0" style={{ backgroundColor: "#1a1612" }}>
              <span className="font-bold tracking-widest uppercase mb-1 sm:mb-0">QUICK COMMANDS:</span>
              <div className="flex flex-wrap gap-2">
                {["help", "about", "skills", "projects", "contact"].map(cmd => (
                  <button 
                    key={cmd}
                    onClick={() => handleCommand(cmd)}
                    className="px-3 py-1.5 rounded transition-colors text-gray-400 hover:text-white"
                    style={{ border: "1px solid rgba(255,255,255,0.15)" }}
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
