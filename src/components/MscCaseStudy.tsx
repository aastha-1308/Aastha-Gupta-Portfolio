import { ArrowLeft, ArrowRight, FileText, Layout, Users, Search, BookOpen, Compass } from "lucide-react";
import homeImg from "../images/msc/home.png";
import aboutImg from "../images/msc/about.png";
import careerImg from "../images/msc/career.png";
import contactImg from "../images/msc/contact.png";
import insightsImg from "../images/msc/insights.png";
import { ActivePage } from "../types";

interface CaseStudyProps {
  onNavigate: (page: ActivePage) => void;
}

export default function MscCaseStudy({ onNavigate }: CaseStudyProps) {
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
              Case Study 01 / MSC Website Redesign
            </span>
          </div>
        </div>
      </div>

      {/* Section 2.1 — Case Study Header */}
      <header className="max-w-[1440px] mx-auto px-6 md:px-20 pt-16 pb-12">
        <div className="space-y-6 max-w-4xl">
          <div className="inline-block border border-indigo-accent/25 bg-indigo-50/50 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-accent">
            Information Architecture · Content Strategy · Wireframing
          </div>

          <h1 className="font-serif text-4xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-none">
            MSC Website Redesign
          </h1>

          <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-neutral-500 border-t border-neutral-100 mt-8">
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">My Role</span>
              <strong className="text-neutral-800 font-sans text-sm">Information Architecture · Content Strategy · Wireframing</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Tools</span>
              <strong className="text-neutral-800 font-sans text-sm">Figma, Stitch (AI-assisted design), stakeholder interviews, competitive analysis</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Context</span>
              <strong className="text-neutral-800 font-sans text-sm">Internship project, MicroSave Consulting · April–June 2026</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Status</span>
              <strong className="text-neutral-800 font-sans text-sm">Wireframes complete, under stakeholder review ahead of high-fidelity phase</strong>
            </div>
          </div>
        </div>

     {/* Hero collage — preview grid of all 5 wireframed pages */}
<div className="w-full grid grid-cols-2 md:grid-cols-5 gap-3 mt-12">
  <div className="h-[220px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={homeImg} alt="Homepage wireframe" className="w-full h-auto block" />
  </div>
  <div className="h-[220px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={aboutImg} alt="About wireframe" className="w-full h-auto block" />
  </div>
  <div className="h-[220px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={careerImg} alt="Career wireframe" className="w-full h-auto block" />
  </div>
  <div className="h-[220px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={contactImg} alt="Contact wireframe" className="w-full h-auto block" />
  </div>
  <div className="h-[220px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={insightsImg} alt="Insights wireframe" className="w-full h-auto block" />
  </div>
</div>
      </header>

      {/* Case Study Content Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-20 py-12 space-y-20">
        
        {/* Section 2.2 — Overview */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Overview</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              MicroSave Consulting (MSC) is a 27-year-old global development consulting firm — 450+ staff, 70+ countries, work spanning financial inclusion, agriculture, health, climate, and digital public infrastructure. Their website had to serve audiences that have almost nothing in common: government partners, donors, job seekers, and journalists.
            </p>
            <p>
              During my internship, I led the end-to-end redesign of five core pages — Homepage, About, Career, Insights, and Contact — covering the full range from first audit through detailed wireframes. I owned the information architecture, the content strategy, and the copy for every section.
            </p>
          </div>
        </section>

        {/* Section 2.3 — The Problem */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Label: Problem</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Problem</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              Before I was given any brief, I went through the live MSC website as a complete outsider and documented everything that felt confusing, unclear, or hard to navigate — friction that's easy to miss once you already know where everything lives. That audit surfaced the core structural problems:
            </p>
            <ul className="list-disc pl-5 space-y-3 text-neutral-600">
              <li>
                <strong>Self-Identification:</strong> The website wasn't helping visitors self-identify which part of MSC was relevant to them.
              </li>
              <li>
                <strong>Depth of Work:</strong> MSC's depth of work wasn't visible without already knowing where to look.
              </li>
              <li>
                <strong>Library Findability:</strong> The insights library — 180+ pages of research, policy briefs, podcasts, and toolkits — had no real findability logic.
              </li>
            </ul>
            <p>
              Stakeholder interviews added a second layer: different internal teams had different ideas about how their work should be represented on the site, with no shared structure to hold it together. The design problem wasn't just visual — it was organizational.
            </p>
          </div>
        </section>

        {/* Section 2.4 — My Role */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Label: Role</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">My Role</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              I owned information architecture, content strategy, copywriting, and wireframing across all five pages. That included running the stakeholder interviews independently, choosing and analyzing the benchmarked competitor sites for each page, writing every line of copy in the wireframes (no lorem ipsum), and building all screens in Figma.
            </p>
            <p>
              My mentor reviewed and signed off on structural decisions; the research, the IA logic, and the written content were mine.
            </p>
          </div>
        </section>

        {/* Section 2.5 — Process */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Label: Process</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Process</h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="relative border-l-2 border-neutral-200 pl-6 space-y-8">
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 1 — Discovery audit</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Before any brief, I used the live site cold and logged every point of friction as a first-time visitor. This gave me a problem list grounded in real experience rather than assumption — and it surfaced things that a longer-tenured team member would have stopped noticing.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 2 — Stakeholder interviews</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I interviewed people across several MSC teams to understand what each team actually does, how their work connects to others', and how they wanted to be presented publicly. The challenge here wasn't gathering information — it was reconciling different teams' competing ideas of what "representing us well" meant into a structure that could hold all of it without flattening anyone's work.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 3 — Competitive benchmarking</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  For each of the five pages, I independently selected five leading websites in the development and consulting space and studied them — not just looked at them. I analyzed navigation architecture, content hierarchy, section sequencing, and layout decisions. For the About page this included Caribou Global, IPE Global, and BCG. The benchmark wasn't "what looks good" — it was "what structural decisions are peer organizations making, and why."
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 4 — Information architecture</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  From the research and interviews, I restructured the entire site: revised sitemap, two-tier navigation, sector-based filtering on the homepage, multi-axis filters for the Insights library, regional grouping for the Contact directory, and tabbed content structure for the Career page.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 5 — Content strategy</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I figured out what content belonged on each page, what order it should appear in, and what each section actually needed to say to serve its audience. Then I wrote it — every section, across all five pages.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 6 — Wireframing in Figma + Stitch</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I used Stitch to generate structural directions quickly in the early exploration phase — it was most useful for breaking early decision paralysis and giving me something to react to, rather than for final craft. Final wireframe refinement was done manually in Figma.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Section 2.6 — Key Design Decisions (Per Page) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Design Exploration</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Key Design Decisions</h2>
            <p className="text-xs text-neutral-500 mt-2">Annotated with screenshots from each wireframe (using wireframe screenshots; the grey wireframe aesthetic actually reads as professional process documentation).</p>
          </div>
          <div className="md:col-span-8 space-y-16">
            
            {/* Homepage */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">01. Homepage</span>
              
             {/* Homepage wireframe — scrollable full-page preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={homeImg} alt="Homepage Wireframe — full page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The hero leads with MSC's four sectors — Agriculture, Climate, Health and Nutrition, Digital Public Infrastructure — as tabs sitting directly below the headline. A visitor can self-select their area of interest in one click instead of wading through a menu. This was a deliberate IA decision: MSC's most meaningful differentiator isn't the company description, it's the depth of work in each sector.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Below the hero, I replaced a generic company intro with "The Problems We Solve" — leading with the beneficiary problem behind each sector rather than MSC's own services. This keeps the page focused on impact, which is actually MSC's pitch. The stat block (65+ countries, 600+ clients, 27 years) is paired with real named funders — World Bank, Asian Development Bank, Mastercard Foundation — so the scale claims have visible proof rather than floating as numbers alone.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed font-semibold text-neutral-800">
                The final CTA splits into two: "Ready to create impact together?" for partners and donors, and "Looking to grow your career?" for candidates. The homepage serves both audiences, and a single CTA was forcing one.
              </p>
            </div>

            {/* About */}
            <div className="space-y-4 border-t border-neutral-100 pt-12">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">02. About</span>
              
             {/* About wireframe — scrollable full-page preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={aboutImg} alt="About Wireframe — full page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                I reversed the usual About page order — most organizations lead with company description, then slip mission in later. For MSC, whose entire pitch is purpose-driven work, leading with the vision statement ("A world where everyone can access the services they deserve") before the company description earns its place structurally.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                To make MSC's reach legible rather than just a wall of numbers, I designed a hub-and-spoke "Our Reach Across the Ecosystem" diagram — total impact at the center radiating out into region-specific breakdowns. The four-pillar "Our Unique Approach" section (Evidence-led, Locally embedded, Co-created, Digital-first) gives MSC a defined point of view rather than generic expertise claims.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed text-neutral-600">
                I also surfaced MSC's sub-brands — HELIX, MI4ID, LE HUB, LAB — as a connected family in a "Specialized Brands" section, which previously had no visibility on the site.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed italic border-l-2 border-indigo-accent pl-4 font-serif">
                The testimonial at the bottom is attributed to a "Senior Ministry Official, Government of India" — a deliberate choice. MSC's real credibility audience is public sector, not corporate.
              </p>
            </div>

            {/* Career */}
            <div className="space-y-4 border-t border-neutral-100 pt-12">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">03. Career</span>
              
          {/* Career wireframe — scrollable full-page preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={careerImg} alt="Career Wireframe — full page" className="w-full h-auto block" />
</div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Rather than a generic "we're hiring" hero, I wrote and tested three headline directions: "Do more impactful work at MSC," "Do more for communities you care about," and "Do more with people who get it." Each led to a different emotional register — the first emphasizes ambition, the second mission, the third belonging. The final version balances all three without leaning too hard on any one.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The hero CTA splits into "See open roles" and "Join our Talent Network" — the second gives passive browsers a lower-commitment entry point rather than forcing every visitor immediately toward an application.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The "Life at MSC" section uses tabs — Our Culture, Learning & Development, Affinity Groups, Staff Stories — so four genuinely different content types sit on one page without creating an endless vertical scroll. The page ends with a location-filtered job search, which is essential for an organization that hires across 70+ countries.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4 border-t border-neutral-100 pt-12">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">04. Contact</span>
              
             {/* Contact wireframe — scrollable full-page preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={contactImg} alt="Contact Wireframe — full page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                I rewrote the subheading to name MSC's actual visitor types — "government partner, donor, client, or journalist" — instead of a generic "get in touch." For a development consultancy, naming the audience directly does two things: it validates the right visitors and it signals to the wrong ones that this form isn't for them, which reduces noise.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The contact form includes an "Organisation" field because most inbound contact to MSC comes from institutions, not individuals. I structured the office directory by region — Africa, South Asia, Southeast Asia, Europe — mirroring how MSC already organizes its global footprint elsewhere and allowing quick navigation to a specific region rather than scanning a flat list.
              </p>
            </div>

            {/* Insights */}
            <div className="space-y-4 border-t border-neutral-100 pt-12">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">05. Insights</span>
              
              {/* Insights wireframe — scrollable full-page preview */}
<div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
  <img src={insightsImg} alt="Insights Wireframe — full page" className="w-full h-auto block" />
</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The Insights library runs past 180 pages. A single search bar wouldn't be enough — people coming to MSC's research aren't necessarily looking for a specific title; they're browsing by topic, format, region, or author. I built a multi-axis filter: Resource Type, Region, Themes, Authors, with a reset button anchored at the bottom of the filter panel.
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed font-semibold text-neutral-800">
                Resource Type is broken into MSC's actual formats — research papers, briefing notes, policy briefs, technical papers, toolkits, blogs, podcasts, India focus notes — rather than a generic "type" category, because the formats represent meaningfully different content and audiences treat them differently.
              </p>
            </div>

          </div>
        </section>

        {/* Section 2.7 — What I Learned */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Takeaways & Insights</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">What I Learned</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-6">
            <div className="space-y-2">
              <h4 className="font-bold text-base text-neutral-900">Content strategy is harder than IA.</h4>
              <p className="text-sm text-neutral-600">
                I expected the structural work — sitemap, nav, filtering logic — to be the most demanding part. It wasn't. Writing real copy for every section of five pages, with no lorem ipsum, forced me to actually understand what each section needed to accomplish and for whom. You can't write a hero headline without deciding whose attention you're trying to hold.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-base text-neutral-900">Stakeholder interviews surface conflict as much as information.</h4>
              <p className="text-sm text-neutral-600">
                Reconciling several teams' different ideas of how they should be represented into one coherent structure took more negotiation than design skill. The IA decisions I made weren't just information design — they were organizational decisions about what MSC prioritizes.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-base text-neutral-900">Stitch is a first-draft tool, not a final-craft tool.</h4>
              <p className="text-sm text-neutral-600">
                It was most useful early, for generating a few structural directions fast and giving me something concrete to react to. The wireframe refinement that actually mattered still happened manually in Figma.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2.8 — Outcome */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">The Result</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Outcome</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              All five pages are complete as detailed wireframes, currently under stakeholder review ahead of the high-fidelity design phase.
            </p>
            <p className="font-semibold text-neutral-800">
              The core IA decisions — two-tier navigation, sector-tabbed homepage, regional Contact directory, tabbed Career content, multi-axis Insights filtering — have been carried through as the foundation for the next stage.
            </p>
          </div>
        </section>

      </main>

      {/* Navigation Footer */}
      <footer className="max-w-[1440px] mx-auto px-6 md:px-20 py-16 border-t border-neutral-100 mt-12 text-center">
        <button
          onClick={() => {
            onNavigate("png");
            window.scrollTo({ top: 0 });
          }}
          className="px-8 py-3 bg-neutral-900 hover:bg-indigo-accent text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 cursor-pointer rounded shadow"
        >
          Next Project: PNG Digital ID Hackathon
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>

    </div>
  );
}
