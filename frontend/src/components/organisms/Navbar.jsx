import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Layers,
  Terminal,
  Rocket,
  QrCode,
  ArrowRight,
  GraduationCap,
  Building2,
  Briefcase,
  ShieldCheck,
  Cpu,
  Award,
} from 'lucide-react';
import BrandLogo from '../atoms/BrandLogo';
import NavItem from '../molecules/NavItem';
import Button from '../atoms/Button';

const SERVICE_PILLARS = [
  {
    id: 'hackathon',
    title: 'Hackathon Portal',
    subtitle: 'Events, QR check-ins & judging',
    icon: Layers,
    to: '/hackathon',
    panelTitle: 'Hackathon Operations Portal',
    panelLinkLabel: 'Open Portal Overview',
    panelFooterText: 'Built for 100 to 10,000+ concurrent builders',
    panelItems: [
      {
        title: 'Sub-Second QR Check-In Desk',
        desc: '1.2s average scan verification with offline resilience and instant kit authorization.',
        icon: QrCode,
        to: '/hackathon',
      },
      {
        title: 'Team Formation & Track Routing',
        desc: 'Automated team size rules, institutional email checks, and mentor slot allocation.',
        icon: Layers,
        to: '/hackathon',
      },
      {
        title: 'Live Jury & Deliverable Reviews',
        desc: 'Synchronized problem unlocks, transparent rubrics, and real-time scoreboards.',
        icon: Award,
        to: '/how-it-works',
      },
    ],
  },
  {
    id: 'coding',
    title: 'Coding Assessment',
    subtitle: '40+ language proctored sandbox',
    icon: Terminal,
    to: '/coding-exams',
    panelTitle: 'Coding & Examination Engine',
    panelLinkLabel: 'Explore Exam Sandbox',
    panelFooterText: 'Zero-downtime semester exams & hiring drives',
    panelItems: [
      {
        title: '40+ Language Isolated Compiler',
        desc: 'Python, Java, C++, and JS execution containers with strict CPU and memory limits.',
        icon: Cpu,
        to: '/coding-exams',
      },
      {
        title: 'Automated Hidden Test Suites',
        desc: 'Instant grading across base, boundary, and stress-scale test cases in milliseconds.',
        icon: Terminal,
        to: '/coding-exams',
      },
      {
        title: 'Proctoring & AST Plagiarism Shield',
        desc: 'Structural code similarity detection and exam integrity telemetry for universities.',
        icon: ShieldCheck,
        to: '/coding-exams',
      },
    ],
  },
  {
    id: 'internships',
    title: 'Internships',
    subtitle: 'Candidates, educators & corporates',
    icon: GraduationCap,
    to: '/internships',
    panelTitle: 'HackPro Engineering Internships',
    panelLinkLabel: 'Explore Full Program',
    panelFooterText: '2026–27 cohorts open • 4–12 week live sprints',
    panelItems: [
      {
        title: 'For Candidates',
        desc: 'Students & graduates applying directly for live engineering sprints & certificates.',
        icon: GraduationCap,
        to: '/internships?audience=candidates',
      },
      {
        title: 'For Educators',
        desc: 'Universities & placement cells nominating cohorts with tracked readiness metrics.',
        icon: Building2,
        to: '/internships?audience=educators',
      },
      {
        title: 'For Corporates',
        desc: 'Hiring partners scouting pre-vetted intern talent from sandboxes and hackathons.',
        icon: Briefcase,
        to: '/internships?audience=corporates',
      },
    ],
  },
];

const FEATURE_ITEMS = [
  {
    title: 'Hackathon Operations Suite',
    desc: 'Custom registrations, sub-second QR entry desks, and synchronized problem drops.',
    icon: Layers,
    to: '/hackathon',
    tag: 'Core Ops',
  },
  {
    title: 'Coding & Examination Engine',
    desc: 'Isolated 40+ language sandboxes with hidden test grading and proctoring.',
    icon: Terminal,
    to: '/coding-exams',
    tag: 'Sandbox',
  },
  {
    title: 'Deliverables to Products',
    desc: 'Post-hackathon code audits, IP licensing handshakes, and accelerator launches.',
    icon: Rocket,
    to: '/product-incubation',
    tag: 'Incubation',
  },
  {
    title: 'Engineering Internships',
    desc: 'Structured 4–12 week guided cohorts bridging campus talent to production code.',
    icon: GraduationCap,
    to: '/internships',
    tag: 'Careers',
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState('internships');
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const servicesRef = useRef(null);
  const featuresRef = useRef(null);
  const servicesCloseTimer = useRef(null);
  const featuresCloseTimer = useRef(null);

  const openServicesMenu = () => {
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
    if (featuresCloseTimer.current) {
      clearTimeout(featuresCloseTimer.current);
      featuresCloseTimer.current = null;
    }
    setFeaturesDropdownOpen(false);
    setServicesDropdownOpen(true);
  };

  const closeServicesMenuDelayed = () => {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    servicesCloseTimer.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 180);
  };

  const openFeaturesMenu = () => {
    if (featuresCloseTimer.current) {
      clearTimeout(featuresCloseTimer.current);
      featuresCloseTimer.current = null;
    }
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
    setServicesDropdownOpen(false);
    setFeaturesDropdownOpen(true);
  };

  const closeFeaturesMenuDelayed = () => {
    if (featuresCloseTimer.current) clearTimeout(featuresCloseTimer.current);
    featuresCloseTimer.current = setTimeout(() => {
      setFeaturesDropdownOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
      if (featuresCloseTimer.current) clearTimeout(featuresCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesDropdownOpen(false);
    setFeaturesDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
      if (featuresRef.current && !featuresRef.current.contains(event.target)) {
        setFeaturesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isServicesActive = ['/hackathon', '/coding-exams', '/internships'].includes(location.pathname);
  const isFeatureActive = ['/product-incubation'].includes(location.pathname);
  const activeService =
    SERVICE_PILLARS.find((s) => s.id === activeServiceId) || SERVICE_PILLARS[2];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-xl shadow-md border-b border-slate-200/90'
          : 'bg-white border-b border-slate-200/80 shadow-xs'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-16' : 'h-20'
          }`}
        >
          {/* Brand Logo */}
          <BrandLogo scrolled={scrolled} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <NavItem to="/">Home</NavItem>

            {/* SERVICES SPLIT MEGA-MENU */}
            <div
              ref={servicesRef}
              className="relative flex items-center"
              onMouseEnter={openServicesMenu}
              onMouseLeave={closeServicesMenuDelayed}
            >
              <button
                type="button"
                onClick={() => {
                  if (servicesDropdownOpen) {
                    setServicesDropdownOpen(false);
                  } else {
                    openServicesMenu();
                  }
                }}
                className={`h-10 px-3.5 rounded-xl flex items-center gap-1.5 text-sm transition-all duration-150 whitespace-nowrap focus:outline-none ${
                  isServicesActive || servicesDropdownOpen
                    ? 'text-primary font-semibold bg-primary-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[100]">
                  <div className="w-[740px] bg-white rounded-3xl shadow-[0_24px_60px_-12px_rgba(15,23,42,0.18),0_4px_16px_-2px_rgba(15,23,42,0.06)] border border-slate-200/90 overflow-hidden relative animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Top Pointer Notch */}
                    <div className="w-3 h-3 bg-white border-t border-l border-slate-200 rotate-45 absolute -top-1.5 left-1/2 -translate-x-1/2 z-10" />

                    <div className="grid grid-cols-12">
                      {/* Left Column: 3 Core Service Pillars */}
                      <div className="col-span-5 bg-slate-50/80 border-r border-slate-200/70 p-4 flex flex-col justify-between">
                        <div>
                          <div className="px-2.5 pb-2.5 mb-2 border-b border-slate-200/70 flex items-center justify-between">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400">
                              Our Services
                            </span>
                            <span className="text-[10px] font-semibold text-primary">
                              3 Pillars
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            {SERVICE_PILLARS.map((pillar) => {
                              const IconComp = pillar.icon;
                              const isSelected = activeService.id === pillar.id;
                              return (
                                <Link
                                  key={pillar.id}
                                  to={pillar.to}
                                  onMouseEnter={() => setActiveServiceId(pillar.id)}
                                  onFocus={() => setActiveServiceId(pillar.id)}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-150 group border ${
                                    isSelected
                                      ? 'bg-white border-slate-200 shadow-sm'
                                      : 'bg-transparent border-transparent hover:bg-white/60'
                                  }`}
                                >
                                  <div
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                      isSelected
                                        ? 'bg-primary text-white shadow-xs'
                                        : 'bg-white border border-slate-200 text-slate-600 group-hover:text-primary'
                                    }`}
                                  >
                                    <IconComp className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div
                                      className={`text-[13px] font-bold leading-snug ${
                                        isSelected ? 'text-primary' : 'text-slate-900'
                                      }`}
                                    >
                                      {pillar.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                                      {pillar.subtitle}
                                    </div>
                                  </div>
                                  <ChevronRight
                                    className={`w-4 h-4 shrink-0 transition-transform ${
                                      isSelected
                                        ? 'text-primary translate-x-0.5'
                                        : 'text-slate-300 opacity-0 group-hover:opacity-100'
                                    }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/70 px-2">
                          <Link
                            to="/contact"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="text-[11px] font-semibold text-slate-600 hover:text-primary inline-flex items-center gap-1.5 transition"
                          >
                            <span>Need a custom institutional setup?</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Column: Contextual Detail & Pathways Panel */}
                      <div className="col-span-7 bg-white p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                            <span className="text-xs font-bold text-slate-900">
                              {activeService.panelTitle}
                            </span>
                            <Link
                              to={activeService.to}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
                            >
                              <span>{activeService.panelLinkLabel}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>

                          <div className="space-y-2">
                            {activeService.panelItems.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <Link
                                  key={sub.title}
                                  to={sub.to}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className="flex items-start gap-3.5 p-3 rounded-2xl border border-transparent hover:border-slate-200 hover:bg-slate-50/80 transition-all group"
                                >
                                  <div className="w-9 h-9 rounded-xl bg-blue-50/90 border border-blue-100 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors mt-0.5">
                                    <SubIcon className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[13px] font-bold text-slate-900 group-hover:text-primary transition">
                                        {sub.title}
                                      </span>
                                      <ArrowRight className="w-3.5 h-3.5 text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                                    </div>
                                    <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">
                                      {sub.desc}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                          <span className="text-[11px] font-medium text-slate-600">
                            {activeService.panelFooterText}
                          </span>
                          <Link
                            to={activeService.to}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-[11px] font-bold hover:bg-primary-dark transition shrink-0"
                          >
                            <span>Explore</span>
                            <ArrowRight className="w-3 h-3 text-secondary" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* FEATURES MEGA-MENU */}
            <div
              ref={featuresRef}
              className="relative flex items-center"
              onMouseEnter={openFeaturesMenu}
              onMouseLeave={closeFeaturesMenuDelayed}
            >
              <button
                type="button"
                onClick={() => {
                  if (featuresDropdownOpen) {
                    setFeaturesDropdownOpen(false);
                  } else {
                    openFeaturesMenu();
                  }
                }}
                className={`h-10 px-3.5 rounded-xl flex items-center gap-1.5 text-sm transition-all duration-150 whitespace-nowrap focus:outline-none ${
                  isFeatureActive || featuresDropdownOpen
                    ? 'text-primary font-semibold bg-primary-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                }`}
              >
                <span>Features</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    featuresDropdownOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                  }`}
                />
              </button>

              {featuresDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[100]">
                  <div className="w-[650px] bg-white rounded-3xl shadow-[0_24px_60px_-12px_rgba(15,23,42,0.18),0_4px_16px_-2px_rgba(15,23,42,0.06)] border border-slate-200/90 p-5 relative animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Top Pointer Notch */}
                    <div className="w-3 h-3 bg-white border-t border-l border-slate-200 rotate-45 absolute -top-1.5 left-1/2 -translate-x-1/2" />

                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                          Platform Capabilities
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold bg-blue-50 text-primary border border-blue-200 px-2.5 py-0.5 rounded-full">
                        Enterprise SLA
                      </span>
                    </div>

                    {/* Crisp 2x2 Grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {FEATURE_ITEMS.map((item, idx) => {
                        const IconComponent = item.icon;
                        return (
                          <Link
                            key={idx}
                            to={item.to}
                            onClick={() => setFeaturesDropdownOpen(false)}
                            className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/40 hover:bg-slate-50 transition-all duration-150 border border-slate-100 hover:border-slate-200 group"
                          >
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[13px] font-bold text-slate-900 group-hover:text-primary transition leading-snug">
                                  {item.title}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-400">
                                  {item.tag}
                                </span>
                              </div>
                              <p className="text-[11.5px] text-slate-500 mt-1 leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Footer Strip */}
                    <div className="mt-4 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="text-[11px] text-slate-600 font-medium">
                          Looking for custom hardware or on-premise exam clusters?
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        onClick={() => setFeaturesDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-[11px] font-bold hover:bg-primary-dark transition shadow-xs shrink-0"
                      >
                        <span>Get Blueprint</span>
                        <ArrowRight className="w-3 h-3 text-secondary" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavItem to="/how-it-works">Workflow</NavItem>
            <NavItem to="/about">About Us</NavItem>
          </nav>

          {/* Right CTA Action */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link to="/contact">
              <Button variant="primary" className="h-10 px-5 text-sm font-semibold shadow-md shadow-primary/20">
                Schedule Walkthrough
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-1">
            <NavItem to="/" onClick={() => setMobileMenuOpen(false)}>
              Home
            </NavItem>

            {/* Mobile Services Accordion */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between py-2 text-sm font-medium text-slate-700"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-2 space-y-2 border-l-2 border-primary/30 my-1 bg-slate-50/60 rounded-r-xl">
                  {SERVICE_PILLARS.map((pillar) => (
                    <div key={pillar.id} className="py-1">
                      <Link
                        to={pillar.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block"
                      >
                        <div className="text-xs font-bold text-slate-800">{pillar.title}</div>
                        <div className="text-[10px] text-slate-500">{pillar.subtitle}</div>
                      </Link>
                      {pillar.id === 'internships' && (
                        <div className="pl-2.5 space-y-1 mt-1.5 border-l border-slate-200">
                          {pillar.panelItems.map((aud) => (
                            <Link
                              key={aud.title}
                              to={aud.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-0.5 text-[11px] font-medium text-primary hover:underline"
                            >
                              {aud.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Features Accordion */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setMobileFeaturesOpen(!mobileFeaturesOpen)}
                className="w-full flex items-center justify-between py-2 text-sm font-medium text-slate-700"
              >
                <span>Features</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileFeaturesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileFeaturesOpen && (
                <div className="pl-4 pr-2 py-2 space-y-2 border-l-2 border-primary/30 my-1 bg-slate-50/60 rounded-r-xl">
                  {FEATURE_ITEMS.map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5"
                    >
                      <div className="text-xs font-bold text-slate-800">{item.title}</div>
                      <div className="text-[10px] text-slate-500">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavItem to="/how-it-works" onClick={() => setMobileMenuOpen(false)}>
              Workflow
            </NavItem>
            <NavItem to="/about" onClick={() => setMobileMenuOpen(false)}>
              About Us
            </NavItem>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" fullWidth size="md" className="font-semibold shadow-md shadow-primary/20">
                Schedule Walkthrough
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
