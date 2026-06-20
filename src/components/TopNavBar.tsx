import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowRight, Github, Linkedin, Calendar, Menu, X } from "lucide-react";
import { ActivePage } from "../types";

interface TopNavBarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenContact: () => void;
}

export default function TopNavBar({ activePage, onNavigate, onOpenContact }: TopNavBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-black transition-all duration-300 ${
        isScrolled ? "py-4 shadow-sm" : "py-6"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => {
            onNavigate("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-serif text-2xl md:text-3xl font-bold text-black tracking-tighter hover:opacity-80 transition-opacity cursor-pointer"
        >
          AASTHA GUPTA
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <button
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`font-sans font-medium text-base relative pb-1 cursor-pointer transition-colors duration-200 ${
              activePage === "home"
                ? "text-black font-bold border-b-2 border-black"
                : "text-zinc-500 hover:text-black font-normal"
            }`}
          >
            Home
          </button>
          <a
            href="#about-section-trigger"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
              setTimeout(() => {
                document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="font-sans font-medium text-base text-zinc-500 hover:text-black transition-colors duration-200"
          >
            About
          </a>
          <button
            onClick={() => {
              alert("Opening Aastha Gupta's resume profile document directory. Pre-compiled CV is starting to download!");
            }}
            className="font-sans font-semibold text-base text-indigo-accent hover:text-indigo-accent/80 transition-colors duration-200"
          >
            Resume (PDF)
          </button>
        </div>

        {/* Buttons / Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenContact}
            className="px-6 py-2 border border-black font-sans font-semibold text-xs tracking-wider uppercase hover:bg-black hover:text-white transition-all duration-300 rounded cursor-pointer"
          >
            Contact
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onOpenContact}
            className="px-3 py-1 border border-black font-sans font-semibold text-[10px] uppercase rounded"
          >
            Contact
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 border border-black rounded text-black hover:bg-zinc-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-black bg-white w-full overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <button
                onClick={() => {
                  onNavigate("home");
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-left font-sans text-lg font-medium self-start ${
                  activePage === "home" ? "font-bold text-indigo-accent" : "text-black"
                }`}
              >
                Home
              </button>
              <a
                href="#about-section-trigger"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("home");
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-left font-sans text-lg font-medium text-black self-start"
              >
                About
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="text-left font-sans text-lg font-medium text-zinc-500 self-start"
              >
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
