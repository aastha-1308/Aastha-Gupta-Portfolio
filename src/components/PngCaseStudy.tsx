import { ArrowLeft, ArrowRight, Award, Calendar, Users, Flame, Building, Layout, Globe } from "lucide-react";
import finalPng from "../images/png-hackathon/final-png.png";
import heiTrack from "../images/png-hackathon/hei-track.png";
import flashbackSection from "../images/png-hackathon/flashback-section.png";
import fsTrack from "../images/png-hackathon/fs-track.png";
import timelineSection from "../images/png-hackathon/timeline-section.png";
import { ActivePage } from "../types";

interface CaseStudyProps {
  onNavigate: (page: ActivePage) => void;
}

export default function PngCaseStudy({ onNavigate }: CaseStudyProps) {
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
              Case Study 02 / PNG National Digital ID Hackathon
            </span>
          </div>
        </div>
      </div>

      {/* Section 3.1 — Case Study Header */}
      <header className="max-w-[1440px] mx-auto px-6 md:px-20 pt-16 pb-12">
        <div className="space-y-6 max-w-4xl">
          <div className="inline-block border border-indigo-accent/25 bg-indigo-50/50 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-accent">
            Visual Design · Interaction Design · Brand Identity · AI-Assisted Prototyping
          </div>

          <h1 className="font-serif text-4xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-none">
            PNG National Digital ID Hackathon
          </h1>

          <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-neutral-500 border-t border-neutral-100 mt-8">
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Project</span>
              <strong className="text-neutral-800 font-sans text-sm">PNG National Digital ID Hackathon 2026 — Landing Page</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">My Role</span>
              <strong className="text-neutral-800 font-sans text-sm">Visual Design · Interaction Design · Brand Identity · AI-Assisted Prototyping</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Tools &amp; Client</span>
              <strong className="text-neutral-800 font-sans text-sm">Figma, Stitch (AI-assisted design) • MicroSave Consulting &amp; PNG Department of ICT (DICT)</strong>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-neutral-400 mb-1">Live Campaign</span>
              <a 
                href="https://digitalidinnovations.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-indigo-accent hover:underline font-bold font-sans text-sm block"
              >
                digitalidinnovations.com
              </a>
            </div>
          </div>
        </div>

       {/* Scrollable full-page screenshot of the final landing page */}
        <div className="w-full h-[640px] bg-neutral-50 border border-neutral-200 rounded-lg mt-12 overflow-y-scroll shadow-sm">
  <img
    src={finalPng}
    alt="PNG National Digital ID Hackathon — full landing page"
    className="w-full h-auto block"
  />
</div>
      </header>

      {/* Case Study Content Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-20 py-12 space-y-20">
        
        {/* Section 3.2 — Overview */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Overview</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              The PNG National Digital ID Hackathon is a government-backed innovation program run by Papua New Guinea's Department of ICT, in partnership with MicroSave Consulting. The 2026 edition — the second — focused on two tracks: a Higher Education Institution (HEI) track for university students, and a Financial Services track for industry players.
            </p>
            <p className="font-semibold text-neutral-800">
              My job was to design the full public-facing landing page: the face of the campaign for participants, partners, sponsors, and government stakeholders across the region.
            </p>
          </div>
        </section>

        {/* Section 3.3 — The Problem */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Problem</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              This wasn't a typical product design brief. The page had several audiences — students deciding whether to enter, organizations considering partnering, government officials checking legitimacy — and it had to do several jobs at once: establish credibility, explain a complex multi-phase program clearly, and drive applications before the deadline.
            </p>
            <p>
              The specific challenge was making a government digital ID hackathon feel both authoritative and energizing. Too official and it loses the students it needs to attract. Too campaign-like and it loses the institutional trust the DICT partnership is supposed to signal.
            </p>
          </div>
        </section>

        {/* Section 3.4 — My Role */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">My Role</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              I owned the full design process: brand identity, color palette, typography, page structure, section-level content decisions, and high-fidelity design in Figma. I used Stitch for early exploration of visual directions before moving into final design.
            </p>
            <p className="font-semibold text-neutral-800">
              All the visual decision-making — including navigating DICT, MSC, and Australian Government stakeholder brand requirements — was mine to balance.
            </p>
          </div>
        </section>

        {/* Section 3.5 — Process */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Label: Process</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">The Process</h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div className="relative border-l-2 border-neutral-200 pl-6 space-y-8">
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 1 — Brief and stakeholder context</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I worked from requirements provided by MSC and DICT — understanding what the hackathon structure looked like (three phases, two tracks, named prizes, specific eligibility rules) and what the organizational hierarchy of partners needed to look like visually (DICT as lead, MSC as partner, Australian Government as supporter).
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 2 — Brand identity</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I established a warm color palette — burnt orange (#E7A159), terracotta (#DE794F), deep red (#D85447), off-white — to balance energy with authority. The palette had to feel distinct from standard government blue while still reading as credible rather than casual. Typography was set to contrast bold display weight headlines with clean body text for readability across a long-scroll page.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 3 — AI-assisted exploration with Stitch</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I used Stitch to quickly explore visual directions for the hero and the phase timeline before committing to a final layout. The value was speed — being able to see three structural directions in the time it would take to build one in Figma — followed by manual refinement of the direction that worked.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-accent" />
                <h3 className="font-bold text-base text-neutral-900 mb-1">Step 4 — High-fidelity design in Figma</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  I designed the full page end to end: hero with live countdown and key logistics, About section, dual-track cards, Hackathon Journey timeline, Rewards section with tabbed HEI/Startup switching, Get Involved section for organizational partners, and footer.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3.6 — Key Design Decisions */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Details &amp; Analysis</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Key Design Decisions</h2>
          </div>
          <div className="md:col-span-8 space-y-16">
            
            {/* Hero */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">01 / The Hero Grid</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The hero leads with the program name and edition context, then immediately anchors the most action-critical information: registration deadline, number of tracks, and location. A live countdown timer creates urgency without manufactured pressure — it's just a factual display of time remaining. The three partner logos are arranged hierarchically: DICT as organizer, MSC as partner, Australian Government as supporter.
              </p>
            </div>

            {/* Two-track structure */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">02 / Dual-Track Architecture</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The HEI and Financial Services tracks have fundamentally different eligibility requirements and entry points. I designed them as side-by-side cards with identical visual weight but distinct content — same structure, same "Learn More" CTA, so neither track reads as the primary option. This was important because the program explicitly wanted equal uptake from both tracks.
              </p>
            </div>

            {/* HEI screenshot placeholder */}
            <div className="space-y-6 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">03 / HEI Track sub-page</span>
              
    {/* Grid of HEI Track related screenshots */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  
  {/* Column 1 — HEI Track */}
  <div className="h-[420px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={heiTrack} alt="HEI Track — full page" className="w-full h-auto block" />
  </div>

  {/* Column 2 — FS Track */}
  <div className="h-[420px] bg-neutral-50 border border-neutral-200 rounded overflow-y-scroll shadow-sm">
    <img src={fsTrack} alt="Financial Services Track — full page" className="w-full h-auto block" />
  </div>

  
  {/* Column 3 — Flashback (top) + Timeline (bottom), stacked */}
<div className="flex flex-col gap-4">
  <div className="bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
    <img src={flashbackSection} alt="Flashback section — 2025 highlights" className="w-full h-auto block" />
  </div>
  <div className="bg-neutral-50 border border-neutral-200 rounded overflow-hidden shadow-sm">
    <img src={timelineSection} alt="Timeline section — hackathon journey" className="w-full h-auto block" />
  </div>
</div>

</div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                The HEI track gets its own dedicated sub-page: eligibility criteria (academic level, team size, gender inclusion), a three-phase Innovation Journey timeline with specific dates and deliverables, and a Prizes & Recognition section. The gender inclusion requirement — at least one female participant per team — is visually called out rather than buried in fine print. It's a program value, not a footnote.
              </p>
            </div>

            {/* Hackathon Journey timeline */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">04 / Hackathon Journey timeline</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The full program spans June through July across multiple phases with overlapping dates and different track-specific milestones. I designed this as a vertical alternating timeline — odd events on the left, even on the right — with the Grand Finale highlighted in a full-width terracotta card to signal it as the endpoint everything is building toward. The challenge was making a complex multi-step timeline scannable rather than overwhelming.
              </p>
            </div>

            {/* Rewards and prizes */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">05 / Rewards and prizes</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                I used tabs — "HEI Track" and "Startup Track" — so participants can see the prizes relevant to them without scrolling past the other track's content. The prizes (SevisPass Pre-Incubation, DICT Internships, Goodies, Certificate, Mentorship) are displayed as icon cards rather than a list, making them feel tangible rather than bureaucratic.
              </p>
            </div>

            {/* Get Involved */}
            <div className="space-y-4 border-t border-neutral-100 pt-8">
              <span className="text-xs font-mono font-bold text-indigo-accent uppercase">06 / Get Involved (partner section)</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The final content section is addressed to organizations — not participants. It lists four specific ways to partner with the hackathon program. This is a conversion section for a completely different audience from the rest of the page, and I positioned it below the participant content so it doesn't interrupt the primary application journey.
              </p>
            </div>

          </div>
        </section>

        {/* Section 3.7 — What I Learned */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">Key Takeaways</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">What I Learned</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-6">
            <div className="space-y-1">
              <strong className="text-neutral-850">Designing for a government stakeholder-facing audience forced me to think about credibility signals</strong>
              <p className="text-sm text-neutral-600 mt-1">
                Every visual decision — palette, hierarchy of logos, how prizes are presented — was also a trust signal. A design choice that reads as polished in a consumer context can read as flippant in this one.
              </p>
            </div>
            <div className="space-y-1">
              <strong className="text-neutral-850">Managing partner brand requirements democratically</strong>
              <p className="text-sm text-neutral-600 mt-1">
                DICT, MSC, Australian Government, TECH5 had to find balanced representation without any one of them visually dominating the page. I ended up using size and placement rather than color to communicate partner tiers, since using color would have clashed with the brand palette.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3.8 — Outcome */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-neutral-100 pt-12">
          <div className="md:col-span-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block mb-1">The Metric</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900">Outcome</h2>
          </div>
          <div className="md:col-span-8 text-neutral-700 leading-relaxed space-y-4">
            <p>
              The page went live at <span className="font-semibold text-neutral-900">digitalidinnovations.com</span> ahead of the application deadline.
            </p>
            <p className="font-semibold text-neutral-800">
              Registration for the 2026 edition is now closed, and the Grand Finale is scheduled for July 20–23 in Port Moresby at the Digital Transformation Summit 2026.
            </p>
          </div>
        </section>

      </main>

      {/* Navigation Footer */}
      <footer className="max-w-[1440px] mx-auto px-6 md:px-20 py-16 border-t border-neutral-100 mt-12 text-center">
        <button
          onClick={() => {
            onNavigate("kaizen");
            window.scrollTo({ top: 0 });
          }}
          className="px-8 py-3 bg-neutral-900 hover:bg-indigo-accent text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 cursor-pointer rounded shadow"
        >
          Next Project: Kaizen Construction
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>

    </div>
  );
}
