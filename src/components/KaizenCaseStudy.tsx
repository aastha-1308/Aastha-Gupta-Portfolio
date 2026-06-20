import { ArrowLeft, ArrowRight, Layout, Home, Users, Laptop, Compass, Mail } from "lucide-react";
import navbarImg from "../images/kaizen/navbar.png";
import homePageImg from "../images/kaizen/home-page.png";
import aboutPageImg from "../images/kaizen/about-page.png";
import servicesPageImg from "../images/kaizen/our-services.png";
import contactFormImg from "../images/kaizen/contact-form.png";
import footerImg from "../images/kaizen/footer.png";
import coverImg from "../images/kaizen/cover.png";
import { ActivePage } from "../types";

interface CaseStudyProps {
  onNavigate: (page: ActivePage) => void;
}

export default function KaizenCaseStudy({ onNavigate }: CaseStudyProps) {
  return (
    <div className="bg-white text-neutral-900 min-h-screen font-sans pb-24 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Case Study Top Nav */}
      <div className="border-b border-neutral-200 py-4 relative z-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 flex justify-between items-center">
          <button
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0 });
            }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:text-indigo-accent transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-accent rounded-full animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest leading-none">
              Case Study 03 / Kaizen Bricks &amp; Care
            </span>
          </div>
        </div>
      </div>

      {/* Section 4.1 — Case Study Header */}
      <header className="max-w-[1440px] mx-auto px-6 md:px-20 pt-16 pb-12">
        <div className="space-y-6 max-w-4xl">
          <div className="inline-block border border-indigo-accent/25 bg-indigo-50/50 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-accent">
            UI Design · Frontend Development · Freelance
          </div>

          <h1 className="font-serif text-4xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-none">
            Kaizen Bricks &amp; Care
          </h1>

          <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-neutral-500 border-t border-neutral-100 mt-8">
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Project</span>
              <strong className="text-neutral-800 font-sans text-sm">Kaizen Bricks &amp; Care — Website Design &amp; Development</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">My Role</span>
              <strong className="text-neutral-800 font-sans text-sm">UI Design · Frontend Development · Freelance</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Tools &amp; Client</span>
              <strong className="text-neutral-800 font-sans text-sm">Figma, Next.js, Tailwind CSS, GSAP • Kaizen Bricks and Care Pvt. Ltd. (construction and interior design firm)</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Status</span>
              <strong className="text-neutral-800 font-sans text-sm">Shipped and live</strong>
            </div>
          </div>
        </div>

       {/* Cover image — sized to content, no scroll needed */}
<div className="w-full bg-[#FAF8F5] border border-neutral-200 rounded-lg mt-12 overflow-hidden shadow-sm">
  <img src={coverImg} alt="Kaizen Bricks & Care — cover" className="w-full h-auto block" />
</div>
      </header>

      {/* Case Study Content Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-20 py-12 space-y-20">
        
        {/* Section 4.2 — Overview */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Overview</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              Kaizen Bricks &amp; Care is a construction and interior design company. They came in with no web presence and needed a site that could communicate their positioning — premium but accessible, design-led but commercially grounded — to homeowners and commercial clients.
            </p>
            <p className="font-semibold text-neutral-800">
              I handled the full pipeline: user flows, wireframes, and visual design in Figma, then built and shipped the final product in Next.js with Tailwind CSS and GSAP animations. This is the project where I owned every decision from brief to deployment.
            </p>
          </div>
        </section>

        {/* Section 4.3 — The Problem */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Problem</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              The client had a clear business — residential and commercial design, minimalist to modern aesthetics, transparent pricing as a differentiator — but no way to communicate it online.
            </p>
            <p>
              The challenge wasn't just building a website; it was building one that could stand in for a sales conversation: establish credibility, show the range of work, explain the process, and get a visitor to make contact. For a services business where the first conversation matters, the contact point had to feel low-friction.
            </p>
          </div>
        </section>

        {/* Section 4.4 — My Role */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">My Role</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              Full project ownership. I ran my own brief from the client conversation, designed the complete UI in Figma starting from wireframes, wrote the interface copy, built the site in Next.js and Tailwind CSS, added GSAP for animation, and shipped the final product.
            </p>
            <p className="font-semibold text-neutral-800">
              The client reviewed and approved at key milestones; there was no design team or engineering team — just me.
            </p>
          </div>
        </section>

        {/* Section 4.5 — Process */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Methodology</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Process</h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="relative border-l-2 border-neutral-200 pl-6 space-y-8">
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 1 — Client brief and user flows</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  From the initial client conversation, I mapped out the user types — prospective homeowners, commercial property clients, and people who just want to browse the portfolio — and built user flows for how each type would move through the site. This drove the navigation structure: Home, About, Designs, Services, Our Work, with a persistent "Get Started" CTA in the navbar.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 2 — Figma design</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I designed all pages in Figma before writing a line of code — wireframes first to nail the layout and content hierarchy, then high-fidelity screens. I established the visual language: warm cream background (#F5F0E8 range), orange-amber accent (#E8692A range) consistent with the Kaizen brand, clean sans-serif typography, and a grid that could hold large imagery without feeling cluttered.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 3 — Build in Next.js + Tailwind CSS</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I translated the Figma designs into production components in Next.js, building reusable components for sections that repeated across pages (cards, service tiles, the team section). Tailwind handled the responsive layout — the site needed to work cleanly on mobile since a significant portion of their audience browses on phone.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 4 — GSAP animation</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I added GSAP animations for the hero entrance, the design gallery carousel, and section scroll reveals. The goal was making the site feel polished and confident without being distracting — animations that enhance the experience of browsing rather than demanding attention.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Section 4.6 — Key Design Decisions */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Design Execution</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Key Design Decisions</h2>
            <p className="text-xs text-neutral-500 mt-2">These are your only shipped, live-product screenshots in the portfolio — give them space.</p>
          </div>
          <div className="md:col-span-8 space-y-16">
            
            {/* Navbar */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">01 / Navbar Representation</span>
              
             {/* Navbar screenshot — sized to content */}
<div className="w-full bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
  <img src={navbarImg} alt="Navbar" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The navbar is clean and minimal — logo left, five navigation items center, "Get Started" as a bordered CTA button right. The active state is highlighted in the brand orange. No hamburger on desktop, no dropdown complexity — the site structure is flat enough that a simple top-level nav holds everything without hierarchy.
              </p>
            </div>

            {/* Home Page */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">02 / Home Page Full Scroll Flow</span>

              {/* Home Page — tall full-scroll screenshot, scrollable preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={homePageImg} alt="Home Page — full scroll" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed font-semibold text-neutral-800">
                The homepage is built as a one-page story: hero → trust signals → about → design gallery → services overview → process → testimonial → contact CTA.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The hero headline — "Transforming Spaces, Elevating Experiences" — is direct and aspirational without being vague. Three quick trust signals sit immediately below the fold: Personalised Designs, 100% Customer Centric, Transparent Pricing. These address the most common objections a first-time visitor has to a design firm before they've built any trust with the brand.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The services section uses a 2×2 grid — Residential, Exterior, Interior, Green Concept — so all four offerings are visible at once without requiring scrolling, while an "Our Services" CTA links through to the dedicated page.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The "How We Work" section uses a five-step horizontal process diagram — Meet a Designer, Plan your house, We Construct, Review & Improve, Move In & Enjoy — to make the journey from inquiry to completion feel clear and low-risk. This was a deliberate conversion decision: one of the biggest barriers for high-ticket services like construction is that the process feels opaque.
              </p>
            </div>

            {/* About Page */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">03 / About Page</span>

        {/* About Page — sized to content, no scroll needed */}
<div className="w-full bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
  <img src={aboutPageImg} alt="About Page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The About page opens with "Who Are We" and "Our Key Objectives" before moving to the founders section — three founder cards with photo, name, and a short biography. The layout is three-column to give each founder equal weight rather than one primary biography.
              </p>
            </div>

            {/* Our Services Page */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">04 / Services Page Grid</span>

              {/* Services Page — sized to content, no scroll needed */}
<div className="w-full bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
  <img src={servicesPageImg} alt="Our Services Page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The services page uses a hero banner specific to services, then a 3×2 card grid — Consultation, Custom Design, Furniture Selection, Lighting Design, Space Planning, Colour Consultation — each with a circular icon and two-line description. The page closes with a full-width "Ready to Transform Your Space?" CTA section with a "Book a Consultation" button. Every page in the site closes with a conversion prompt, because the goal of every page is ultimately to get someone to make contact.
              </p>
            </div>

            {/* Contact Form modal */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">05 / Two-Step Contact Modal</span>

              {/* Contact Form modal — sized to content, no scroll needed */}
<div className="w-full bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm flex justify-center">
  <img src={contactFormImg} alt="Contact Form modal" className="h-auto max-w-md w-full block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed font-semibold text-neutral-800">
                The contact form is a two-step modal — step 1 collects name, phone number, and email; step 2 collects the project details.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                This decision was intentional: a long single-screen form feels like a commitment. Breaking it into two short steps reduces perceived effort and increases completion. The "1/2" indicator in the top-left corner tells the visitor exactly where they are and how much is left.
              </p>
            </div>

            {/* Footer */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">06 / Footer and Copyright Shell</span>

            {/* Footer — sized to content, no scroll needed */}
<div className="w-full bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
  <img src={footerImg} alt="Footer" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                Minimal: company name, copyright. For a services business at this stage, a clean footer is the right call — the contact flow is handled higher up the page and doesn't need to be repeated.
              </p>
            </div>

          </div>
        </section>

        {/* Section 4.7 — What I Learned */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Takeaways &amp; Growth</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">What I Learned</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-6">
            <div className="space-y-1">
              <strong className="text-neutral-850 block">Designing and building the same product is a different discipline</strong>
              <p className="text-sm text-neutral-600 mt-1">
                Decisions I made in Figma sometimes looked fine at screen size and broke at viewport edge cases I hadn't thought about — which meant iterating on the design inside the code, not just the other way around.
              </p>
            </div>
            <div className="space-y-1">
              <strong className="text-neutral-850 block">GSAP animation is easy to overdo</strong>
              <p className="text-sm text-neutral-600 mt-1">
                My first pass had more entrance animations than the page needed, and walking back to a more restrained set made the site feel more confident, not less. Restraint in animation is a design decision the same way restraint in copy is.
              </p>
            </div>
            <div className="space-y-1">
              <strong className="text-neutral-850 block">Translating ambiguous feedback into precise visual edits</strong>
              <p className="text-sm text-neutral-600 mt-1">
                Owning the client relationship as well as the product taught me things a team project doesn't: how to take feedback that comes as a feeling ("it doesn't feel premium enough") and translate it into a specific visual change, rather than waiting for a design brief to arrive.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4.8 — Outcome */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E8692A] uppercase block mb-1">Deployment Success</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Outcome</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              Shipped and live. The site is Kaizen Bricks &amp; Care's primary web presence.
            </p>
            <p className="font-semibold text-neutral-855">
              All sections — homepage, about, services, designs gallery, contact — are fully responsive and deployed.
            </p>
          </div>
        </section>

      </main>

      {/* Navigation Footer */}
      <footer className="max-w-[1440px] mx-auto px-6 md:px-20 py-16 border-t border-neutral-100 mt-12 text-center space-y-6">
        <h4 className="font-serif text-xl font-bold tracking-tight">Do you want to return to the begining of the case studies?</h4>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => {
              onNavigate("msc");
              window.scrollTo({ top: 0 });
            }}
            className="px-8 py-3 border border-neutral-900 hover:bg-neutral-100 text-neutral-900 text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 cursor-pointer rounded"
          >
            Review MSC Website Redesign
          </button>
          <button
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0 });
            }}
            className="px-8 py-3 bg-neutral-900 hover:bg-indigo-accent text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 cursor-pointer rounded shadow"
          >
            Return to Homepage
          </button>
        </div>
      </footer>

    </div>
  );
}
