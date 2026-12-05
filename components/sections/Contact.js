"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/globals/BrandIcons";
import emailjs from "@emailjs/browser";



export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMsg("");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
      );

      setFormState("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success state after a few seconds
      setTimeout(() => setFormState("idle"), 4000);
    } catch (err) {
      setFormState("error");
      setErrorMsg("Failed to send. Please try again or email directly.");
      console.error("EmailJS error:", err);
    }
  };

  const inputClass = `w-full px-5 py-4 outline-none placeholder:opacity-40 transition-all duration-300 font-mono text-sm`;
  const inputStyle = {
    background: "rgba(13,5,32,0.7)",
    border: "1px solid rgba(168,85,247,0.3)",
    color: "#ffffff",
    borderRadius: "0.75rem",
  };

  return (
    <section id="contact" className="py-28 px-4 lg:px-16" style={{ background: "#0d0520" }}>
      <div ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16 max-w-[1280px] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-label"
          >
            Get In Touch
          </motion.p>
          <div className="purple-divider mx-auto" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-heading text-white"
            style={{ display: "inline-block" }}
          >
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 max-w-xl mx-auto text-lg"
            style={{ color: "rgba(255,255,255,0.78)" }}
          >
            Have a project in mind or want to collaborate? I&apos;m always open
            to new opportunities and exciting conversations.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-[1280px] mx-auto">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="dark-card p-10">
              <h3 className="text-3xl font-medium mb-4 font-heading" style={{ color: "var(--primary)" }}>
                Open to Opportunities
              </h3>
              <p className="leading-relaxed mb-8 opacity-80" style={{ color: "var(--primary)" }}>
                Whether you have a project, a collaboration idea, an internship
                offer, or just want to talk tech — my inbox is always open!
              </p>

              {/* Social Links */}
              <div className="flex flex-col gap-4">
                <motion.a
                  href="https://www.linkedin.com/in/hindavi-patil-3b6844356"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 p-5 transition-all duration-300 group hover:bg-[var(--surface-muted)]"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: "var(--radius-standard)",
                  }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center opacity-80 grayscale-[20%]"
                  >
                    <LinkedInIcon size={24} style={{ color: "#0077B5" }} />
                  </div>
                  <div>
                    <p className="font-bold font-heading text-lg" style={{ color: "var(--primary)" }}>LinkedIn</p>
                    <p className="text-xs uppercase tracking-wider font-mono opacity-70" style={{ color: "var(--primary)" }}>Connect with me</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://github.com/Hindavipatil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 p-5 transition-all duration-300 group hover:bg-[var(--surface-muted)]"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: "var(--radius-standard)",
                  }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center opacity-80"
                  >
                    <GitHubIcon size={24} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <p className="font-bold font-heading text-lg" style={{ color: "var(--primary)" }}>GitHub</p>
                    <p className="text-xs uppercase tracking-wider font-mono opacity-70" style={{ color: "var(--primary)" }}>See my code</p>
                  </div>
                </motion.a>

                <motion.a
                  href="mailto:patilhindavi2006@gmail.com"
                  className="flex items-center gap-6 p-5 transition-all duration-300 group hover:bg-[var(--surface-muted)]"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: "var(--radius-standard)",
                  }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center opacity-80"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M24 5.46V18c0 1.1-.9 2-2 2H2C.9 20 0 19.1 0 18V5.46l12 7.27 12-7.27z" fill="#EA4335"/>
                      <path d="M24 4c0-1.1-.9-2-2-2H2C.9 2 0 2.9 0 4v1.46l12 7.27 12-7.27V4z" fill="#FBBC05"/>
                      <path d="M0 5.46V18c0 1.1.9 2 2 2h1V7.27L0 5.46z" fill="#34A853"/>
                      <path d="M22 20h1c1.1 0 2-.9 2-2V5.46L21 7.27V20h1z" fill="#4285F4"/>
                      <path d="M0 4v1.46l3 1.81V7.27L0 5.46V4z" fill="#34A853"/>
                      <path d="M24 4v1.46l-3 1.81V7.27l3-1.81V4z" fill="#4285F4"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold font-heading text-lg" style={{ color: "var(--primary)" }}>Email</p>
                    <p className="text-xs uppercase tracking-wider font-mono opacity-70" style={{ color: "var(--primary)" }}>patilhindavi2006@gmail.com</p>
                  </div>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="dark-card p-10">
              <h3 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-eb-garamond),serif", color: "#fff" }}>Send a Message</h3>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="stitch-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="stitch-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="stitch-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hey! I'd love to work with you on..."
                    required
                    rows={5}
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                  />
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={formState === "loading" || formState === "success"}
                  className="stitch-btn-primary w-full py-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formState === "loading" && (
                    <Loader2 size={20} className="animate-spin" />
                  )}
                  {formState === "success" && <CheckCircle size={20} />}
                  {formState === "error" && <AlertCircle size={20} />}
                  {formState === "idle" && <Send size={20} />}
                  {formState === "loading"
                    ? "Sending..."
                    : formState === "success"
                    ? "Message Sent!"
                    : formState === "error"
                    ? "Try Again"
                    : "Send Message"}
                </motion.button>

                {/* Error message */}
                {formState === "error" && errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-800 text-sm font-mono text-center font-bold"
                  >
                    {errorMsg}
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
