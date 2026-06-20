import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Eye, Layers, Compass, Code, Mail, Linkedin, Github } from "lucide-react";
import { ActivePage } from "../types";

interface PortfolioHomeProps {
  onNavigate: (page: ActivePage) => void;
  onOpenContact: () => void;
}

export default function PortfolioHome({ onNavigate, onOpenContact }: PortfolioHomeProps) {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  // Aastha's three flagship projects
  const projects = [
    {
      id: "msc",
      urlPath: "/projects/1",
      title: "MSC Website Redesign",
      readTime: "15 min",
      description: "Restructured five core pages of a global development consulting firm's website — from a cold-eyes audit through stakeholder interviews, competitive benchmarking, and detailed wireframes.",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=600&auto=format&fit=crop", // Elegant wireframe / document paper aesthetic
      category: "Information Architecture · Content Strategy · Wireframing",
      details: "MicroSave Consulting internship project • April–June 2026"
    },
    {
      id: "png",
      urlPath: "/projects/2",
      title: "PNG National Digital ID Hackathon",
      readTime: "12 min",
      description: "Designed a campaign-style landing page for a government-backed digital ID hackathon in Papua New Guinea — from brand identity through high-fidelity interactive sections.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600&auto=format&fit=crop", // Vibrant campaign/workshop aesthetic
      category: "Visual Design · Interaction Design · AI-Assisted Prototyping",
      details: "Coordinated with Papua New Guinea's Department of ICT (DICT)"
    },
    {
      id: "kaizen",
      urlPath: "/projects/3",
      title: "Kaizen Bricks & Care",
      readTime: "10 min",
      description: "Took a construction and interior design company from zero to a shipped website — designed the full UI in Figma, then built and deployed it in Next.js with GSAP animations.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop", // Elegant architecture / clean interior aesthetic
      category: "Freelance · End-to-End · Design + Development",
      details: "Shipped and live client website"
    }
  ];

  // Aastha's skills strip values
  const skills = [
    "Figma", "Stitch", "Information Architecture", "Wireframing", "Prototyping", 
    "Design Systems", "User Research", "Stakeholder Interviews", "Competitive Analysis", 
    "React.js", "Next.js", "Tailwind CSS", "WCAG Accessibility"
  ];

  const handleScrollToWork = () => {
    document.getElementById("work-grid-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadResume = () => {
    // Generate a simple alert / virtual trigger indicating resume download
    alert("Opening Aastha Gupta's resume profile document directory. Pre-compiled CV is starting to download!");
  };

  return (
    <div className="bg-white text-black min-h-screen selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 2.1 — HERO SECTION */}
      <header className="relative min-h-[90vh] flex items-center border-b border-black/10 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:24px_24px] [background-position:center]">
        
        <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-20 py-24 text-left">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 max-w-4xl"
          >
            {/* Meta Tags */}
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-widest block">
                Portfolio of Aastha Gupta
              </span>
              <h2 className="font-sans text-sm font-bold text-indigo-accent uppercase tracking-wider">
                UI/UX Designer &amp; Frontend Developer
              </h2>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-5xl md:text-8xl leading-none font-extrabold tracking-tight text-black">
              I design with <br />
              structure, <span className="italic text-indigo-accent">ship with code.</span>
            </h1>

            {/* Subheadline description */}
            <p className="font-sans text-base md:text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Final-year BTech IT student with hands-on experience in information architecture, product design, and frontend development. I take a project from wireframe to working product — and I document the thinking behind every decision.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={handleScrollToWork}
                className="px-8 py-3.5 bg-black hover:bg-indigo-accent text-white text-xs font-bold uppercase tracking-widest transition-all cursor-pointer rounded shadow flex items-center gap-2"
              >
                View my work
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={handleDownloadResume}
                className="px-8 py-3.5 bg-white text-black border border-black/40 hover:border-black text-xs font-bold uppercase tracking-widest transition-all cursor-pointer rounded shadow-sm"
              >
                Download Resume
              </button>
            </div>

            {/* Subtle context line */}
            <p className="text-[11px] text-neutral-400 font-mono italic">
              * Currently open to full-time and internship opportunities in product design and UI/UX.
            </p>

          </motion.div>
        </div>

        {/* Scroll helper */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
          <button 
            onClick={handleScrollToWork}
            aria-label="Scroll down to projects"
            className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-400 hover:text-indigo-accent hover:border-indigo-accent transition-all cursor-pointer animate-none"
          >
            <ArrowDown className="w-4.5 h-4.5 animate-bounce" />
          </button>
        </div>
      </header>

      {/* 2.2 — ABOUT (SHORT VERSION) */}
      <section id="about-section" className="border-b border-black/10 py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4 space-y-1.5 text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-neutral-400 block pb-1 border-b border-neutral-100 max-w-[80px]">
              BIOGRAPHY
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-black">
              Who I am
            </h2>
          </div>

          <div className="md:col-span-8 space-y-8 text-left">
            <div className="font-sans text-zinc-650 text-base leading-relaxed space-y-6 max-w-3xl">
              <p>
                I'm a designer who codes — which means I think in systems, not just screens. My background in IT gives me a technical lens that most design-only portfolios don't have: I understand developer boundaries, I can parse a component specification sheet, and I can build the precise designs I sketch.
              </p>
              <p>
                My work spans information architecture, content strategy, wireframing, and high-fidelity design across civic tech, consulting, and commercial clients. I use Figma daily, utilize AI-assisted tools like Stitch to move faster in early exploration, and write my own copy rather than relying on placeholder text.
              </p>
            </div>

            {/* Skills strip (visual tags, not a list) */}
            <div className="space-y-3 pt-4">
              <span className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                SPECIALIZATION SPECTRUM:
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 bg-zinc-50 border border-black/10 text-black text-xs font-mono font-medium rounded-full cursor-default hover:bg-neutral-100"
                  >
                    • {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2.3 — FEATURED PROJECTS */}
      <section id="work-grid-section" className="max-w-[1440px] mx-auto px-6 md:px-20 py-24 scroll-mt-20 text-left">
        <div className="flex items-baseline justify-between mb-16 border-b border-zinc-200 pb-8">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-neutral-400 block">
              PORTFOLIO SELECTIONS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black tracking-tight">
              Featured Case Studies
            </h2>
          </div>
          <span className="font-mono text-xs text-neutral-400 uppercase font-semibold hidden sm:inline">
            MSC • PNG • KAIZEN
          </span>
        </div>

        {/* 3 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <article 
              key={project.id} 
              className="flex flex-col bg-white border border-black/15 rounded-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Product Thumbnail image */}
              <div 
                onClick={() => {
                  onNavigate(project.id as ActivePage);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="overflow-hidden bg-zinc-50 border-b border-black/10 transition-all aspect-[4/3] cursor-pointer relative group"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white text-black border border-black px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm shadow-sm flex items-center gap-2">
                    <Eye className="w-4 h-4 text-indigo-accent" />
                    Explore Case Study
                  </div>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  
                  {/* Category Tags */}
                  <span className="text-[9px] font-mono leading-relaxed font-bold uppercase tracking-wider text-indigo-accent block">
                    {project.category}
                  </span>

                  <h3 
                    onClick={() => {
                      onNavigate(project.id as ActivePage);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="font-serif text-2xl font-bold text-black cursor-pointer hover:text-indigo-accent transition-colors"
                  >
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs text-zinc-500 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Arrow Action CTA */}
                <div className="pt-4 border-t border-neutral-100 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-zinc-400">
                    Read Time: {project.readTime}
                  </span>
                  
                  <button 
                    onClick={() => {
                      onNavigate(project.id as ActivePage);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-neutral-800 hover:text-indigo-accent transition-colors cursor-pointer"
                  >
                    View Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </article>
          ))}
        </div>
      </section>

      {/* 2.4 — ALSO BUILT (COMPACT) */}
      <section className="bg-neutral-900 text-white border-t border-b border-black py-24 text-left">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4 space-y-2">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-indigo-accent block">
              SUPPLEMENTAL DEV
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white italic">
              Also Built
            </h2>
            <p className="font-mono text-xs text-neutral-400">
              Interactive design systems &amp; personal APIs
            </p>
          </div>

          <div className="md:col-span-8 space-y-8">
            <div className="divide-y divide-neutral-800">
              
              {/* Entry 1 */}
              <div className="pb-6 space-y-2">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-sans font-bold text-base text-white">Valorium Ventures</h4>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase font-bold">SQUARESPACE + DESIGN SYSTEMS</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed max-w-3xl">
                  Built a full design system (color, typography, button hierarchy, section theming) for a VC firm's Squarespace site, then translated it into a live responsive website.
                </p>
              </div>

              {/* Entry 2 */}
              <div className="py-6 space-y-3">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-sans font-bold text-base text-white">Showtime &amp; Smart Travel Diary</h4>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase font-bold">MERN &amp; REACT TV DIARIES</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed max-w-3xl">
                  Personal development platforms. <strong>Showtime</strong> is a fully interactive movie/TV discovery app built on the TMDB API with debounced search functionality (React.js). <strong className="text-white">Smart Travel Diary</strong> is a full-stack, geotagged travel log on the MERN stack integrated with JWT authentication and Mapbox interactive navigation indices.
                </p>
              </div>

              {/* GitHub Link */}
              <div className="pt-6">
                <a 
                  href="https://github.com/aastha-1308" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-accent hover:underline"
                >
                  <Github className="w-4 h-4 text-white" />
                  GitHub: aastha-1308
                </a>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2.5 — CONTACT STRIP */}
      <section className="bg-white py-24 text-left">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-5 space-y-6">
            <span className="text-xs font-bold text-indigo-accent uppercase tracking-widest font-mono">
              COLLABORATE TODAY
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight text-black">
              Let's talk
            </h2>
            
            <p className="font-sans text-sm text-zinc-500 leading-relaxed max-w-md">
              I'm open to product design internships, full-time roles, and freelance projects. If you're building something thoughtful, I'd like to hear about it.
            </p>
          </div>

          <div className="md:col-span-7 border border-black/15 rounded bg-zinc-50 p-8 md:p-10 space-y-8">
            <h3 className="font-serif text-xl font-bold">Get in Touch Directly</h3>
            
            <div className="space-y-4 text-xs font-mono">
              
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <span className="text-neutral-400 font-bold">EMAIL INQUIRIES:</span>
                <a 
                  href="mailto:aasthagupta1308@gmail.com" 
                  className="font-bold text-black underline hover:text-indigo-accent flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4 text-neutral-400" />
                  aasthagupta1308@gmail.com
                </a>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <span className="text-neutral-400 font-bold">LINKEDIN NETWORK:</span>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-bold text-black underline hover:text-indigo-accent flex items-center gap-1.5"
                >
                  <Linkedin className="w-4 h-4 text-neutral-400" />
                  Aastha Gupta LinkedIn
                </a>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-neutral-400 font-bold">REPOSITORY HUB:</span>
                <a 
                  href="https://github.com/aastha-1308" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-bold text-black underline hover:text-indigo-accent flex items-center gap-1.5"
                >
                  <Github className="w-4 h-4 text-neutral-400" />
                  aastha-1308 GitHub
                </a>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
