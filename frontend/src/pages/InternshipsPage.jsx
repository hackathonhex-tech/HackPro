import React, { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  ChevronDown,
  Code2,
  Cpu,
  Cloud,
  Server,
  Database,
  ShieldCheck,
  Sparkles,
  GitBranch,
  Terminal,
  Award,
  Users,
  Briefcase,
  GraduationCap,
  Building2,
  FileCheck2,
  MessageSquare,
  Rocket,
  ClipboardEdit,
} from 'lucide-react';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import FeatureCard from '../components/molecules/FeatureCard';
import InternshipApplicationForm from '../components/organisms/InternshipApplicationForm';

const AUDIENCE_CARDS = [
  {
    id: 'candidates',
    title: 'For Candidates',
    icon: GraduationCap,
    description:
      'Build real production software, sharpen AI-assisted engineering workflows, and earn verified project credentials.',
    bullets: [
      'Real-world sprint projects & GitHub PR reviews',
      'Proctored coding sandbox skill benchmarks',
      'Verified internship certificate & merit LOR',
    ],
    ctaLabel: 'Apply as a candidate',
    actionType: 'student',
  },
  {
    id: 'educators',
    title: 'For Educators',
    icon: Building2,
    description:
      'Make every student placement-ready with guided coding labs, batch nominations, and structured academic tracking.',
    bullets: [
      'Nominate top students or full department cohorts',
      'Weekly progress logs & placement readiness metrics',
      'Academic credit & curriculum-aligned outcomes',
    ],
    ctaLabel: 'Nominate a student',
    actionType: 'nomination',
  },
  {
    id: 'corporates',
    title: 'For Corporates',
    icon: Briefcase,
    description:
      'Discover pre-vetted engineering interns based on verified code quality, sandbox tests, and hackathon deliverables.',
    bullets: [
      'Campus & lateral pre-assessed intern pipelines',
      'AI-assisted coding & architecture evaluations',
      'Convert top hackathon teams into project interns',
    ],
    ctaLabel: 'Partner for hiring',
    actionType: 'contact',
  },
];

const TRACKS_WE_TEACH = [
  {
    title: 'Full-Stack Development',
    duration: '4 – 12 Weeks',
    icon: Code2,
    description:
      'Design and ship responsive web applications from scratch using modern component architectures, REST APIs, and cloud deployments.',
    topics: ['React & Tailwind CSS', 'Next.js APIs', 'MongoDB / SQL', 'Vercel & Auth'],
  },
  {
    title: 'AI / ML & Applied GenAI',
    duration: '6 – 12 Weeks',
    icon: Cpu,
    description:
      'Build practical AI pipelines, prompt engineering systems, semantic search tools, and production-ready intelligent assistants.',
    topics: ['Python & FastAPI', 'LLM Integration', 'RAG Pipelines', 'Model Evaluation'],
  },
  {
    title: 'Cloud & DevOps Engineering',
    duration: '4 – 8 Weeks',
    icon: Cloud,
    description:
      'Master containerization, CI/CD automation, environment security, and zero-downtime deployment pipelines.',
    topics: ['Docker & Containers', 'GitHub Actions', 'DNS & SSL Routing', 'Monitoring'],
  },
  {
    title: 'Java & Spring Boot Backend',
    duration: '6 – 12 Weeks',
    icon: Server,
    description:
      'Engineer scalable enterprise backend services with clean OOP design patterns, relational databases, and API testing.',
    topics: ['Core Java & DSA', 'Spring Boot REST', 'PostgreSQL / JPA', 'JUnit Testing'],
  },
  {
    title: 'Python & Data Engineering',
    duration: '4 – 8 Weeks',
    icon: Database,
    description:
      'Develop ETL workflows, analytical dashboards, and clean data APIs built for high-volume operational reporting.',
    topics: ['Python & Pandas', 'SQL Optimization', 'API Pipelines', 'Data Modeling'],
  },
  {
    title: 'Cybersecurity & AppSec',
    duration: '4 – 8 Weeks',
    icon: ShieldCheck,
    description:
      'Audit web applications for OWASP vulnerabilities, implement secure OTP/JWT flows, and harden API endpoints.',
    topics: ['OWASP Top 10', 'API Auth Hardening', 'Security Headers', 'Audit Reports'],
  },
];

const WHAT_WE_PROVIDE = [
  {
    icon: GitBranch,
    title: 'Real GitHub Production Workflows',
    description:
      'No passive video watching. Every intern works inside structured Git branches, submits pull requests, and receives line-by-line engineering reviews.',
  },
  {
    icon: Terminal,
    title: 'HackPro Sandbox & Code Benchmarks',
    description:
      'Validate your problem-solving speed and code quality on our 40+ language proctored compiler with real-time test-case telemetry.',
  },
  {
    icon: FileCheck2,
    title: 'Weekly Architecture & Milestone Reviews',
    description:
      'Structured sprint checkpoints ensure you build clean, maintainable modules instead of fragile prototypes.',
  },
  {
    icon: Award,
    title: 'Verified Certificates & Merit LOR',
    description:
      'Receive a QR-verifiable HackPro Internship Certificate upon completion, plus Letters of Recommendation for top-performing builders.',
  },
];

const WHAT_WE_SUPPORT = [
  {
    icon: MessageSquare,
    title: 'Dedicated Mentor Doubt Resolution',
    description:
      'Get unstuck fast with scheduled office hours, architecture walkthroughs, and direct engineering feedback throughout your sprint.',
  },
  {
    icon: Users,
    title: 'Resume, LinkedIn & GitHub Polish',
    description:
      'We help turn your internship commits and deployed project URLs into recruiter-ready portfolio proof of work.',
  },
  {
    icon: Briefcase,
    title: 'Mock Technical Interviews & DSA Prep',
    description:
      'Practice live coding rounds, API debugging, and system walkthroughs tailored to product startups and corporate hiring drives.',
  },
  {
    icon: Rocket,
    title: 'Placement & Incubation Transition',
    description:
      'Outstanding capstone deliverables can fast-track into our Product Incubation pipeline or be showcased directly to hiring partners.',
  },
];

const INTERNSHIP_FAQS = [
  {
    question: 'Who can apply?',
    answer:
      'Students in any year of a degree programme (B.E./B.Tech, B.Sc./BCA, M.E./M.Tech, MCA, or Diploma) and recent graduates with foundational coding interest can apply.',
  },
  {
    question: 'Is the internship paid?',
    answer:
      'Performance-based stipends are offered on live corporate and production project tracks. Short-term 4-week foundational campus sprints are fee-free and aligned with university academic credits.',
  },
  {
    question: 'Can a college nominate many students at once?',
    answer:
      'Yes — educators and placement cells can submit nominations using the "I\'m nominating a student" toggle below, or contact sarvanan@hackpro.in for a bulk cohort CSV upload template.',
  },
  {
    question: 'What happens after I submit?',
    answer:
      "You'll receive an instant email confirmation with your reference ID, followed by a link to your HackPro Skill Challenge if shortlisted within 3 working days.",
  },
  {
    question: 'What durations and work modes are supported?',
    answer:
      'We support flexible 4-week, 6-week, 8-week, 12-week, and 6-month tracks in Remote, Hybrid, or On-site modes tailored to your college semester schedule.',
  },
];

export default function InternshipsPage() {
  const [searchParams] = useSearchParams();
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('student');
  const [selectedTrack, setSelectedTrack] = useState('Full-Stack Development');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const formSectionRef = useRef(null);
  const curriculumRef = useRef(null);
  const audienceRef = useRef(null);

  const openAndScrollToForm = (mode = 'student', track = null) => {
    setFormMode(mode);
    if (track) setSelectedTrack(track);
    setShowForm(true);
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  useEffect(() => {
    const audience = searchParams.get('audience');
    if (audience === 'educators') {
      setFormMode('nomination');
    } else if (audience === 'candidates') {
      setFormMode('student');
    }
    if (audience) {
      setTimeout(() => {
        audienceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [searchParams]);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <PageHeader
        badge="Services • HackPro Career & Technical Internships"
        title={
          <>
            Hands-On Engineering Internships Built for{' '}
            <span className="text-primary font-extrabold">Real Production Impact.</span>
          </>
        }
        subtitle="Bridge the gap between college theory and production software. Train across full-stack, AI, and cloud tracks, validate your skills in proctored HackPro sandboxes, and ship real deliverables with senior mentor guidance."
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <Button
            variant="primary"
            onClick={() => openAndScrollToForm('student')}
            className="font-semibold shadow-lg shadow-primary/25"
          >
            <span>Enquire / Enrol Now</span>
            <ArrowRight className="w-4 h-4 ml-1.5 text-secondary" />
          </Button>
          <Button
            variant="secondary"
            onClick={() => curriculumRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="font-semibold"
          >
            <span>Explore What We Teach</span>
          </Button>
        </div>
      </PageHeader>

      {/* 2. THREE AUDIENCE DIFFERENTIATIONS (For Candidates, For Educators, For Corporates) */}
      <section ref={audienceRef} className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 hero-animate-1">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Tailored Internship Pathways
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
              Designed for Candidates, Educators &amp; Corporates
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Whether you are applying directly, nominating students from your campus, or scouting verified intern talent, HackPro gives you a structured pathway.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 hero-animate-2">
            {AUDIENCE_CARDS.map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  className="card-soft p-7 sm:p-8 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/70 text-primary flex items-center justify-center">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900">{card.title}</h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>

                    <ul className="mt-5 space-y-2.5">
                      {card.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-blue-50 text-primary flex items-center justify-center shrink-0 mt-0.5 border border-blue-100">
                            <Check className="w-3 h-3" strokeWidth={2.5} />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-4 border-t border-slate-100">
                    {card.actionType === 'contact' ? (
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openAndScrollToForm(card.actionType)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline cursor-pointer"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE TEACH (Curriculum & Specialization Tracks) */}
      <section ref={curriculumRef} className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Curriculum &amp; Domains
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
              What All We Teach
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Practical, mentor-led engineering tracks focused on modern production stacks, clean architecture, and deployable proof of work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRACKS_WE_TEACH.map((track) => {
              const IconComp = track.icon;
              return (
                <FeatureCard
                  key={track.title}
                  icon={<IconComp className="w-5 h-5" />}
                  badge={track.duration}
                  title={track.title}
                  description={track.description}
                  footer={
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {track.topics.map((topic) => (
                          <span
                            key={topic}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openAndScrollToForm('student', track.title)}
                        className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                      >
                        <span>Apply for this track</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  }
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE PROVIDE & WHAT WE SUPPORT */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column: What We Provide */}
            <div>
              <div className="mb-8">
                <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
                  Core Programme Features
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                  What We Provide
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Every intern receives access to enterprise engineering workflows, sandbox infrastructure, and verified recognition.
                </p>
              </div>

              <div className="space-y-4">
                {WHAT_WE_PROVIDE.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-200 transition flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 text-primary flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: What We Support */}
            <div>
              <div className="mb-8">
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
                  Mentorship &amp; Career Outcomes
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                  What We Support
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Continuous human mentorship and placement readiness beyond just writing code.
                </p>
              </div>

              <div className="space-y-4">
                {WHAT_WE_SUPPORT.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-200 transition flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STEP INTERNSHIP JOURNEY */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
              Seamless Onboarding Pipeline
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              How Your HackPro Internship Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Apply or Nominate',
                desc: 'Submit your student profile or college nomination with GitHub and resume PDF.',
              },
              {
                step: '02',
                title: 'Skill Challenge',
                desc: 'Shortlisted candidates receive a HackPro Sandbox coding challenge link.',
              },
              {
                step: '03',
                title: 'Guided Project Sprint',
                desc: 'Build production features over 4–12 weeks with weekly mentor PR reviews.',
              },
              {
                step: '04',
                title: 'Demo & Certification',
                desc: 'Present at Demo Day, receive your verified certificate, LOR, and hiring referrals.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80"
              >
                <div className="text-2xl font-extrabold text-secondary mb-3">{item.step}</div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERNSHIP FAQS + ENQUIRE / ENROL BUTTON TO DISPLAY FORM UNDER FAQS */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
                Frequently Asked Questions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                Internship FAQs
              </h2>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 divide-y divide-slate-200 shadow-xs overflow-hidden">
              {INTERNSHIP_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="p-5 sm:p-6 transition">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Enquire / Enrol CTA Bar under FAQs */}
            <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-blue-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Applications Open • 2026–27 Cohorts</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Ready to Apply or Nominate a Student?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Click the button to open the internship application &amp; enquiry form right below.
                </p>
              </div>

              <Button
                variant="primary"
                onClick={() => {
                  const nextState = !showForm;
                  setShowForm(nextState);
                  if (nextState) {
                    setTimeout(() => {
                      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }
                }}
                className="shrink-0 font-semibold shadow-md shadow-primary/20"
              >
                <ClipboardEdit className="w-4 h-4 mr-2" />
                <span>{showForm ? 'Hide Application Form' : 'Enquire / Enrol Now'}</span>
              </Button>
            </div>
          </div>

          {/* 7. INTERNSHIP APPLICATION FORM (Revealed under FAQ section when Enquire / Enrol is clicked) */}
          <div ref={formSectionRef} className="scroll-mt-24">
            {showForm && (
              <div className="mt-10 animate-in fade-in slide-in-from-top-4 duration-300">
                <InternshipApplicationForm
                  initialType={formMode}
                  initialTrack={selectedTrack}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
