import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Linkedin, Github, Send, Sparkles, Check, Phone, ArrowUpRight } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Information Architecture & Web Strategy",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [simulatedFeedback, setSimulatedFeedback] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setSimulatedFeedback(
        `Thank you ${formData.name}! Your request for an "${formData.projectType}" consultation is submitted. Aastha will reach out within 24 hours at ${formData.email}.`
      );
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      projectType: "Information Architecture & Web Strategy",
      message: "",
    });
    setStatus("idle");
    setSimulatedFeedback("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop wrapper */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative bg-white border border-black/25 w-full max-w-xl overflow-hidden rounded-lg shadow-2xl z-10 text-black"
          >
            {/* Header */}
            <div className="bg-black text-white p-6 md:p-8 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-2xl font-bold italic">Let's build something real.</h3>
                <p className="font-sans text-xs opacity-80 mt-1">
                  Product Designer &amp; UI/UX Developer • Available for internships and projects
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-indigo-accent text-3xl font-light cursor-pointer focus:outline-none"
              >
                &times;
              </button>
            </div>

            {/* Content area */}
            <div className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              {status !== "success" ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-zinc-300 rounded px-3 py-2 font-sans text-sm focus:outline-none focus:border-indigo-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-zinc-300 rounded px-3 py-2 font-sans text-sm focus:outline-none focus:border-indigo-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Project Intent Focus
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full border border-zinc-300 rounded px-3 py-2 bg-white font-sans text-sm focus:outline-none focus:border-indigo-accent"
                    >
                      <option>Information Architecture &amp; Web Strategy</option>
                      <option>Vibrant Campaign &amp; Event Platforms</option>
                      <option>Next.js &amp; Frontend Coded Implementations</option>
                      <option>Design System Creation &amp; Setup</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share a brief overview of what you are building..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-zinc-300 rounded px-3 py-2 font-sans text-sm focus:outline-none focus:border-indigo-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-3 bg-black hover:bg-indigo-accent text-white font-sans font-bold text-xs tracking-widest uppercase transition-all rounded flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Transmitting Intent...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Direct Message
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="mx-auto w-16 h-16 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center text-emerald-600">
                    <Check className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl font-bold">Submission Confirmed</h4>
                    <p className="font-sans text-sm text-zinc-600 mt-2 max-w-sm mx-auto">
                      {simulatedFeedback}
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="px-6 py-2 border border-zinc-300 hover:border-black font-sans text-xs uppercase rounded transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}

              {/* Direct channels */}
              <div className="border-t border-zinc-100 pt-6">
                <span className="block font-sans text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 text-center">
                  Direct Core Portals
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="mailto:aasthagupta1308@gmail.com"
                    className="flex items-center gap-3 p-3 border border-zinc-200 hover:border-indigo-accent rounded-md group transition-all"
                  >
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-accent rounded flex items-center justify-center transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="block font-sans text-[10px] text-zinc-400 font-bold uppercase">Official Mail</span>
                      <span className="font-sans text-[11px] font-semibold truncate group-hover:text-indigo-accent transition-colors">
                        aasthagupta1308@gmail.com
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 border border-zinc-200 hover:border-indigo-accent rounded-md group transition-all"
                  >
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-accent rounded flex items-center justify-center transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="block font-sans text-[10px] text-zinc-400 font-bold uppercase">Professional</span>
                      <span className="font-sans text-sm font-semibold group-hover:text-indigo-accent transition-colors flex items-center gap-0.5">
                        LinkedIn Portal <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
