import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ExternalLink, CheckCircle, CheckCircle2, QrCode, Terminal, Sparkles, Layers, Code2, ShieldCheck, Cpu } from 'lucide-react';
import Badge from '../components/atoms/Badge';
import Button from '../components/atoms/Button';
import StatCard from '../components/molecules/StatCard';
import ScannerSimulator from '../components/organisms/ScannerSimulator';
import HeroLaptopDisplay from '../components/organisms/HeroLaptopDisplay';

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION (Matches Layout in Reference Image: Left Content + Right Laptop Device) */}
      <section className="relative pt-10 pb-20 lg:pt-14 lg:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/60 w-full">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* LEFT COLUMN: Headings, Subtext, Badges & CTA Buttons with Motion Effects */}
            <div className="lg:col-span-7 text-left">
              {/* Animated Pill Badge */}
              <div className="hero-animate-1 mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-primary text-xs font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                <span>Unified Hackathon & Examination Infrastructure</span>
              </div>

              {/* High-Impact Headline with Shimmer Motion & Brand Keyword */}
              <h1 className="hero-animate-2 text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 leading-[1.14]">
                <span className="sr-only">HackPro - </span>Run Flawless Hackathons.
                <br className="hidden sm:inline" />
                Conduct <span className="shimmer-text font-extrabold">Coding Exams.</span>
              </h1>

              {/* Short & Effective Description */}
              <p className="hero-animate-3 mt-4 text-base sm:text-lg text-slate-600 font-normal max-w-2xl leading-relaxed">
                Deploy sub-second QR check-ins, synchronized problem releases, 40+ language proctored sandboxes, and post-hackathon deliverable incubation — zero operational downtime.
              </p>

              {/* Feature Badges with Motion Effects */}
              <div className="hero-animate-3 mt-5 flex flex-wrap gap-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs hover:border-primary transition">
                  <QrCode className="w-3.5 h-3.5 text-primary" />
                  <span>Sub-Second QR Check-in</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs hover:border-primary transition">
                  <Terminal className="w-3.5 h-3.5 text-primary" />
                  <span>Python, Java & JS Sandbox</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs hover:border-primary transition">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Deliverables Incubation</span>
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="hero-animate-4 mt-7 flex flex-col sm:flex-row items-center gap-3.5">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" size="md" className="w-full sm:w-auto font-semibold shadow-lg shadow-primary/25">
                    <span>Get Event Blueprint</span>
                    <ArrowRight className="w-4 h-4 ml-1.5 text-secondary" />
                  </Button>
                </Link>
                <a
                  href="https://app.hackpro.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="secondary" size="md" className="w-full sm:w-auto font-semibold">
                    <ExternalLink className="w-3.5 h-3.5 text-primary mr-1.5" />
                    <span>See App</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Realistic Laptop Device Mockup with Gentle Floating Motion (Centered & Balanced) */}
            <div className="lg:col-span-5 relative hero-animate-3 hero-float flex justify-center items-center">
              <HeroLaptopDisplay />
            </div>

          </div>

          {/* Trust Stats Bar */}
          <div className="mt-16 pt-10 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <StatCard value="1.2s" label="Average QR Check-in Time" highlight />
            <StatCard value="10,000+" label="Concurrent Evaluated Coders" />
            <StatCard value="100%" label="Deliverable Tracking Accuracy" highlight />
            <StatCard value="Zero" label="Reported Platform Downtime" />
          </div>
        </div>
      </section>

      {/* DUAL CORE PILLARS */}
      <section className="py-20 bg-white border-y border-slate-200 w-full">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="blue">Core Service Offerings</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">Engineered for Operational Excellence</h2>
            <p className="text-slate-600 mt-3 text-base">
              We take care of the entire software suite and ground desk logistics so your organizing team can focus on sponsorships and judging.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Pillar 1: Hackathon Suite */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 relative group flex flex-col justify-between">
              <div>
                {/* Header Row with Icon & Badges */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-13 h-13 p-3 rounded-2xl bg-blue-50 border border-blue-200/70 text-primary flex items-center justify-center shadow-xs group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <Layers className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-primary bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full">
                    End-to-End Suite
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition tracking-tight">
                  End-to-End Hackathon Suite
                </h3>
                <p className="text-slate-600 mt-2.5 text-sm leading-relaxed">
                  Eliminate chaotic Google Forms, paper check-in queues, and lost submissions. Complete unified ground-desk and cloud command operations.
                </p>

                {/* Structured Feature Micro-Cards */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Custom Registration & Team Formation</strong>
                      Enforce team size limits (1-4 coders), institutional email verifications, and single-click join links.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Sub-Second QR Ground Check-in</strong>
                      Instant camera attendee verification with offline local sync cache and welcome kit validation.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Synchronized Problem Statement Release</strong>
                      Simultaneous fair timer unlock with encrypted attachment downloads across all participant portals.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Deliverable Ingestion & Multi-Judge Scoring</strong>
                      GitHub repository validation, video demo submission, and multi-criteria weighted judging rubrics.
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                <Link to="/hackathon" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm hover:underline">
                  <span>Explore Hackathon Suite</span>
                  <ArrowRight className="w-4 h-4 text-secondary" />
                </Link>
                <span className="text-[11px] text-slate-400 font-medium">Pre-Event &rarr; Ground Day &rarr; Post-Event</span>
              </div>
            </div>

            {/* Pillar 2: Coding Assessment & Exam Engine (Scoped to Python, Java, JavaScript) */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 relative group flex flex-col justify-between">
              <div>
                {/* Header Row with Icon & 3 Language Tags */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                  <div className="w-13 h-13 p-3 rounded-2xl bg-blue-50 border border-blue-200/70 text-primary flex items-center justify-center shadow-xs group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <Code2 className="w-6 h-6" />
                  </div>
                  {/* Language Badges */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      🐍 Python
                    </span>
                    <span className="text-[10px] font-bold text-orange-900 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      ☕ Java
                    </span>
                    <span className="text-[10px] font-bold text-yellow-900 bg-yellow-50 border border-yellow-200 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      ⚡ JavaScript
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition tracking-tight">
                  Coding Assessment & Exam Engine
                </h3>
                <p className="text-slate-600 mt-2.5 text-sm leading-relaxed">
                  Run competitive knockout coding challenges or proctored university semester practical examinations with sandboxed execution.
                </p>

                {/* Structured Feature Micro-Cards */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Python, Java & JavaScript Sandbox Compiler</strong>
                      Isolated Docker container runners for Python 3.12, Java 21 OpenJDK, and Node.js 20 with strict CPU (0.5 vCPU) and 256MB memory caps.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Automated Hidden Test-Cases & Edge Cases</strong>
                      Sub-second evaluation against boundary conditions, custom stdin/stdout assertions, and runtime limits.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Real-Time Dynamic Leaderboard</strong>
                      Live ACM-ICPC penalty scoring, execution benchmarks, accuracy rating, and automatic tie-breaker sorting.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200/60 transition">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300 shadow-2xs mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div className="text-xs text-slate-700 leading-snug">
                      <strong className="text-slate-900 block font-semibold">Plagiarism & Anti-Cheat Proctoring Shields</strong>
                      Abstract Syntax Tree (AST) code structure similarity detection, full tab-switch logging, and clipboard lockdown.
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                <Link to="/coding-exams" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm hover:underline">
                  <span>Explore Assessment Engine</span>
                  <ArrowRight className="w-4 h-4 text-secondary" />
                </Link>
                <span className="text-[11px] text-slate-400 font-medium">Knockouts & University Lab Exams</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES TO PRODUCTS HIGHLIGHT */}
      <section className="py-20 bg-slate-50 w-full">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="card-soft rounded-3xl p-8 sm:p-12 border border-slate-200 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <Badge variant="blue" className="mb-4">Strategic Post-Event Value</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                  Don't Let Winning Ideas End in Forgotten Repositories.
                </h2>
                <p className="text-slate-600 mt-4 text-base leading-relaxed">
                  Most hackathons conclude when the final awards are presented. We provide a structured <strong>Post-Hackathon Incubation Pipeline</strong>: actively managing participant deliverables, auditing code quality, and turning raw prototypes into deployable, investment-ready products.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="text-primary font-semibold text-base">01. Code Audit</div>
                    <div className="text-xs text-slate-600 mt-1">Refactoring hackathon prototype code into production architecture.</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="text-primary font-semibold text-base">02. IP & Licensing</div>
                    <div className="text-xs text-slate-600 mt-1">Clear intellectual property handshakes for colleges, sponsors, and teams.</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="text-primary font-semibold text-base">03. Incubation</div>
                    <div className="text-xs text-slate-600 mt-1">Connecting student prototypes to startup accelerators and seed grants.</div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link to="/product-incubation">
                    <Button variant="primary">
                      <span>Explore Incubation Roadmap</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Pipeline Monitor Card */}
              <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-7 rounded-2xl border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <span className="text-xs text-slate-400 font-medium">Pipeline Monitor</span>
                  <span className="text-xs text-secondary flex items-center gap-1.5 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-secondary pulse-live" /> Active Status
                  </span>
                </div>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700">
                    <div className="flex justify-between text-xs text-slate-400 font-medium">
                      <span>Stage 1: Deliverable Intake</span>
                      <span className="text-emerald-400 font-semibold">Complete</span>
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">GitHub Repository, Slide Deck & Demo Video</div>
                  </div>

                  <div className="text-center text-slate-400 text-xs font-medium">&darr; Automated Security & Dependency Scanning</div>

                  <div className="p-3.5 rounded-xl bg-blue-950/80 border border-blue-500/50">
                    <div className="flex justify-between text-xs text-blue-200 font-medium">
                      <span>Stage 2: Technical Product Audit</span>
                      <span className="text-blue-300 font-semibold">In Progress</span>
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">Dockerization, API Benchmarking & Feasibility</div>
                  </div>

                  <div className="text-center text-slate-400 text-xs font-medium">&darr; Institutional & Accelerator Match</div>

                  <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700">
                    <div className="flex justify-between text-xs text-slate-400 font-medium">
                      <span>Stage 3: Incubation Ready</span>
                      <span className="text-secondary font-semibold">Ready to Launch</span>
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">Campus Beta Trial & Seed Grant Application</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SCANNER DEMO SECTION */}
      <section className="py-20 bg-white border-t border-slate-200 w-full">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="blue">Interactive Demonstration</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">Test Drive the Attendance Scanner</h2>
            <p className="text-slate-600 mt-2 text-sm">
              Experience how our ground desk scanner validates teams in under a second without paper bottlenecks. Connected live to the Next.js backend API.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <ScannerSimulator />
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Elevate Your Next Technical Event?</h2>
          <p className="text-blue-100 mt-3 text-base max-w-2xl mx-auto font-normal">
            Share your expected dates, participant count, and required modules. We will send you an architectural execution plan within 2 hours.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent" size="lg">Build Your Event Blueprint Now</Button>
            </Link>
            <Link to="/product-incubation">
              <Button variant="outline" size="lg">Learn About Deliverable Incubation</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
