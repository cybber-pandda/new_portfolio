"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader, Mail, MapPin, Phone, BookOpen, Download, MessageSquare, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon, XTwitterIcon } from "./SocialIcons";
import { personal } from "../data/portfolio";


// ─── Contact SVG illustration ──────────────────────────────────
function ContactIllustration() {
  return (
    <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-xs mx-auto" aria-hidden="true">
      {/* Envelope body */}
      <rect x="40" y="70" width="240" height="160" rx="12" fill="rgba(17,24,39,0.8)" stroke="rgba(6,182,212,0.3)" strokeWidth="1.5"/>
      {/* Envelope flap */}
      <path d="M40 82 L160 155 L280 82" stroke="rgba(6,182,212,0.4)" strokeWidth="1.5" fill="none"/>
      <path d="M40 70 L160 148 L280 70 Z" fill="rgba(6,182,212,0.07)"/>

      {/* Bottom lines */}
      <path d="M40 230 L100 170" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
      <path d="M280 230 L220 170" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>

      {/* Paper inside */}
      <rect x="90" y="90" width="140" height="110" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)"/>
      <rect x="102" y="106" width="80" height="7" rx="3.5" fill="rgba(6,182,212,0.5)"/>
      <rect x="102" y="121" width="116" height="5" rx="2.5" fill="rgba(255,255,255,0.12)"/>
      <rect x="102" y="133" width="90" height="5" rx="2.5" fill="rgba(255,255,255,0.08)"/>
      <rect x="102" y="145" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="102" y="162" width="40" height="20" rx="6" fill="rgba(6,182,212,0.35)"/>

      {/* Floating dots/particles */}
      {[[28,40],[290,50],[15,160],[300,140],[160,30],[50,200]].map(([cx,cy],i)=>(
        <circle key={i} cx={cx} cy={cy} r="3" fill="rgba(6,182,212,0.4)" opacity={0.4+i*0.1}>
          <animate attributeName="cy" values={`${cy};${cy-10};${cy}`} dur={`${2+i*0.5}s`} repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur={`${2+i*0.5}s`} repeatCount="indefinite"/>
        </circle>
      ))}

      {/* Send arrow */}
      <g transform="translate(240,30)">
        <circle cx="20" cy="20" r="20" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.4)" strokeWidth="1.5"/>
        <path d="M12 20 L28 20 M22 14 L28 20 L22 26" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </svg>
  );
}

// ─── Input field ───────────────────────────────────────────────
function FormField({ label, id, type = "text", name, value, onChange, error, placeholder, rows }) {
  const Tag = rows ? "textarea" : "input";
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <Tag
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required
        className={`w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 input-glow transition-all duration-200 resize-none ${
          error ? "border-red-500/50 bg-red-500/5" : "border-white/10 hover:border-white/20"
        }`}
        style={{ border: error ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(255,255,255,0.08)" }}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            className="flex items-center gap-1.5 text-xs text-red-400"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Contact info card ─────────────────────────────────────────
function ContactInfoCard() {
  const links = [
    { icon: Mail, label: "Email", value: personal.email, href: personal.socials.email },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { icon: GithubIcon, label: "GitHub", value: personal.socials.github.replace("https://", ""), href: personal.socials.github },
    { icon: LinkedinIcon, label: "LinkedIn", value: personal.socials.linkedin.replace("https://", ""), href: personal.socials.linkedin },
    { icon: MapPin, label: "Location", value: personal.location, href: null },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Illustration */}
      <div className="h-48">
        <ContactIllustration />
      </div>

      {/* Info items */}
      <div className="glass rounded-2xl p-5 flex flex-col gap-4" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
        {links.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/15 to-blue-600/15 border border-cyan-400/15 flex items-center justify-center shrink-0">
              <Icon size={14} className="text-cyan-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-600 font-mono-accent">{label}</p>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="text-sm text-slate-300 hover:text-cyan-400 transition-colors truncate block"
                >
                  {value}
                </a>
              ) : (
                <span className="text-sm text-slate-300">{value}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Availability note */}
      <div
        className="glass rounded-xl p-4 flex items-start gap-3"
        style={{ border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          I'm currently <span className="text-green-400 font-medium">available for freelance work</span> and full-time opportunities. Response time: within 24 hours.
        </p>
      </div>
    </div>
  );
}

// ─── Validate ──────────────────────────────────────────────────
function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = "Name is required.";
  if (!fields.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Please enter a valid email.";
  if (!fields.message.trim()) errors.message = "Message is required.";
  else if (fields.message.trim().length < 20) errors.message = "Message must be at least 20 characters.";
  return errors;
}

// ─── What Happens Next Card ────────────────────────────────────
function WorkflowCard() {
  const steps = [
    {
      num: "01",
      icon: MessageSquare,
      title: "Initial Inquiry",
      desc: "I will review your message and reply via email within 24 hours to schedule a discussion."
    },
    {
      num: "02",
      icon: Phone,
      title: "Discovery Call",
      desc: "We will align on the project scope, technical requirements, and goals."
    },
    {
      num: "03",
      icon: FileText,
      title: "Action Plan",
      desc: "I will provide a structured proposal outlining the timeline, cost, and implementation plan."
    }
  ];

  return (
    <motion.div
      className="glass rounded-2xl p-6 mt-6"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
        <span className="text-cyan-400 font-mono-accent text-xs">~/</span>
        What Happens Next?
      </h3>
      <div className="grid md:grid-cols-3 gap-5">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="flex flex-col gap-3 relative">
              {/* Number and Line */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono-accent text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-400/20">
                  {step.num}
                </span>
                <div className="h-px bg-white/5 flex-grow hidden md:block" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white flex items-center gap-1.5 mb-1.5">
                  <Icon size={12} className="text-cyan-400" />
                  {step.title}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

/**
 * Contact section — form with validation and success/error states.
 */
export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "2ed52d1c-82e9-475a-9a73-aba36836a5ba",
          name: fields.name,
          email: fields.email,
          message: fields.message,
          subject: `Portfolio Contact Form - ${fields.name}`,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
        setFields({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 scroll-mt-28" aria-label="Contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono-accent text-sm text-cyan-400 tracking-widest uppercase mb-3">
            <span className="opacity-50 mr-2">04.</span>Let's connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white section-line">
            Get In Touch
          </h2>
          <p className="mt-5 text-slate-400 max-w-xl">
            Have a project in mind or want to discuss an opportunity? I'd love to hear from you. Fill out the form or reach out directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Form — 3 cols */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  className="glass rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-5 h-full min-h-64"
                  style={{ border: "1px solid rgba(34,197,94,0.25)" }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle size={32} className="text-green-400" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-slate-400 text-sm">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  </div>
                  <motion.button
                    onClick={() => setStatus("idle")}
                    className="text-sm text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
                    whileHover={{ scale: 1.05 }}
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="glass rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      label="Your Name"
                      id="contact-name"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="Jane Smith"
                    />
                    <FormField
                      label="Email Address"
                      id="contact-email"
                      type="email"
                      name="email"
                      value={fields.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="jane@example.com"
                    />
                  </div>
                  <FormField
                    label="Message"
                    id="contact-message"
                    name="message"
                    value={fields.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Tell me about your project or what you'd like to discuss..."
                    rows={5}
                  />

                  {status === "error" && (
                    <motion.div 
                      className="p-4 rounded-xl border border-red-500/25 bg-red-500/10 text-red-400 text-xs flex items-center gap-2"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <AlertCircle size={14} />
                      Something went wrong. Please check your connection and try again.
                    </motion.div>
                  )}

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow disabled:opacity-70 disabled:cursor-not-allowed"
                    whileHover={status !== "loading" ? { scale: 1.02 } : {}}
                    whileTap={status !== "loading" ? { scale: 0.98 } : {}}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {status === "loading" ? (
                        <motion.span
                          key="loading"
                          className="flex items-center gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Loader size={16} className="animate-spin" />
                          Sending...
                        </motion.span>
                      ) : (
                        <motion.span
                          key="send"
                          className="flex items-center gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Send size={16} />
                          Send Message
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
            <WorkflowCard />
          </motion.div>

          {/* Info — 2 cols */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ContactInfoCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
