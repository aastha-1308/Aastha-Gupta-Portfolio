import React, { useState, useEffect } from "react";
import { ActivePage } from "./types";
import TopNavBar from "./components/TopNavBar";
import PortfolioHome from "./components/PortfolioHome";
import MscCaseStudy from "./components/MscCaseStudy";
import PngCaseStudy from "./components/PngCaseStudy";
import KaizenCaseStudy from "./components/KaizenCaseStudy";
import ContactModal from "./components/ContactModal";
import { Mail, Linkedin, ArrowUp } from "lucide-react";

export default function App() {
  // Map page slug paths and numeric path params like /projects/1 etc.
  const getPageFromPath = (path: string): ActivePage => {
    const normalized = path.toLowerCase().trim();
    if (normalized.includes("/projects/")) {
      const parts = normalized.split("/projects/");
      const slug = parts[parts.length - 1].split("/")[0];
      if (slug === "1" || slug === "msc") return "msc";
      if (slug === "2" || slug === "png") return "png";
      if (slug === "3" || slug === "kaizen") return "kaizen";
      if (["msc", "png", "kaizen"].includes(slug)) {
        return slug as ActivePage;
      }
    }
    return "home";
  };

  const getPathFromPage = (page: ActivePage): string => {
    if (page === "home") return "/";
    if (page === "msc") return "/projects/1";
    if (page === "png") return "/projects/2";
    if (page === "kaizen") return "/projects/3";
    return `/projects/${page}`;
  };

  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromPath(window.location.pathname));
  const [contactOpen, setContactOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronized Navigation function supporting HTML5 History
  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    const targetPath = getPathFromPage(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  };

  // Listen for browser back / forward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Monitor scroll height to show scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col selection:bg-indigo-100 selection:text-indigo-900 scroll-smooth">
      {/* Dynamic Header */}
      <TopNavBar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Core Router Viewports */}
      <main className="flex-grow">
        {activePage === "home" ? (
          <PortfolioHome
            onNavigate={handleNavigate}
            onOpenContact={() => setContactOpen(true)}
          />
        ) : activePage === "msc" ? (
          <MscCaseStudy
            onNavigate={handleNavigate}
          />
        ) : activePage === "png" ? (
          <PngCaseStudy
            onNavigate={handleNavigate}
          />
        ) : (
          <KaizenCaseStudy
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Persistent Global Footer bar */}
      <footer className="border-t border-black bg-zinc-50 py-16 text-left">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-black">
          
          <div className="md:col-span-6 space-y-4">
            <h3 className="font-serif text-3xl font-bold italic tracking-tighter">AASTHA GUPTA</h3>
            <p className="font-sans text-xs text-zinc-500 max-w-sm leading-relaxed">
              UI/UX Designer &amp; Frontend Developer specializing in information architecture, content strategy, and robust responsive implementations.
            </p>
            <p className="font-sans text-xs text-neutral-400">
              © {new Date().getFullYear()} Aastha Gupta. Designed with systems, shipped with code.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="block font-sans text-xs font-bold uppercase tracking-wider text-neutral-400">Portfolio Portals</span>
            <div className="flex flex-col gap-2 font-sans text-xs font-semibold">
              <button
                onClick={() => {
                  handleNavigate("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-left text-neutral-500 hover:text-indigo-accent transition-colors cursor-pointer"
              >
                Home Overview
              </button>
              <button
                onClick={() => {
                  handleNavigate("msc");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-left text-neutral-500 hover:text-indigo-accent transition-colors cursor-pointer"
              >
                Case Study 01: MSC Website
              </button>
              <button
                onClick={() => {
                  handleNavigate("png");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-left text-neutral-500 hover:text-indigo-accent transition-colors cursor-pointer"
              >
                Case Study 02: PNG Hackathon
              </button>
              <button
                onClick={() => {
                  handleNavigate("kaizen");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-left text-neutral-500 hover:text-indigo-accent transition-colors cursor-pointer"
              >
                Case Study 03: Kaizen Construction
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="block font-sans text-xs font-bold uppercase tracking-wider text-neutral-400">Direct Channels</span>
            <div className="flex flex-col gap-2 font-sans text-xs font-semibold text-neutral-500">
              <a 
                href="mailto:aasthagupta1308@gmail.com" 
                className="hover:text-indigo-accent transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" /> aasthagupta1308@gmail.com
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-indigo-accent transition-colors flex items-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn Protocol
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll up Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-40 bg-black hover:bg-indigo-accent text-white p-3 rounded-full border border-black shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Slide-over Inquiry Drawer Component */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
