import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronDown, Sparkles, Layers, Terminal, Rocket, QrCode, ArrowRight, GraduationCap, Building2, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../atoms/BrandLogo';
import NavItem from '../molecules/NavItem';
import Button from '../atoms/Button';

function formatDisplayName(name) {
  if (!name) return 'Host Organizer';
  const clean = name.replace(/\d+$/, '').replace(/[._]/g, ' ').trim();
  return clean
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ') || name;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [internshipsSubOpen, setInternshipsSubOpen] = useState(false);
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const servicesRef = useRef(null);
  const featuresRef = useRef(null);
  const profileRef = useRef(null);

  // Track window scroll for dynamic top navbar logo and compact state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setServicesDropdownOpen(false);
    setInternshipsSubOpen(false);
    setFeaturesDropdownOpen(false);
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
        setInternshipsSubOpen(false);
      }
      if (featuresRef.current && !featuresRef.current.contains(event.target)) {
        setFeaturesDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const isServicesActive = ['/hackathon', '/coding-exams', '/internships'].includes(location.pathname);
  const isFeatureActive = ['/product-incubation'].includes(location.pathname);

  const serviceItems = [
    {
      title: 'Hackathon Portal',
      desc: 'End-to-end team registration, sub-second QR check-in & live mentor grading',
      icon: Layers,
      to: '/hackathon',
      badge: 'Core Portal',
      badgeColor: 'bg-blue-50 text-primary border-blue-200',
    },
    {
      title: 'Coding Assessment',
      desc: '40+ language proctored compiler, hidden test suites & anti-plagiarism shield',
      icon: Terminal,
      to: '/coding-exams',
      badge: 'Sandbox',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      title: 'Internships',
      desc: 'Mentor-led engineering sprints, campus nominations & industry hiring pipelines',
      icon: GraduationCap,
      to: '/internships',
      badge: '3 Pathways',
      badgeColor: 'bg-secondary/40 text-slate-900 border-secondary/80',
      hasAudienceSub: true,
    },
  ];

  const internshipAudiences = [
    {
      title: 'For Candidates',
      desc: 'Students & graduates applying directly',
      icon: GraduationCap,
      to: '/internships?audience=candidates',
    },
    {
      title: 'For Educators',
      desc: 'Colleges & placement cell nominations',
      icon: Building2,
      to: '/internships?audience=educators',
    },
    {
      title: 'For Corporates',
      desc: 'Pre-vetted intern cohorts & hiring',
      icon: Briefcase,
      to: '/internships?audience=corporates',
    },
  ];

  const featureItems = [
    {
      title: 'Hackathon Operations Suite',
      desc: 'Custom registration, sub-second QR check-in & synchronized release',
      icon: Layers,
      to: '/hackathon',
      badge: 'Core Ops',
      badgeColor: 'bg-blue-50 text-primary border-blue-200',
    },
    {
      title: 'Coding & Examination Engine',
      desc: 'Python, Java & JS sandbox compiler, automated test suites & proctoring',
      icon: Terminal,
      to: '/coding-exams',
      badge: 'Sandbox',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      title: 'Deliverables to Products',
      desc: 'Post-hackathon code audits, IP licensing handshakes & accelerator launch',
      icon: Rocket,
      to: '/product-incubation',
      badge: 'Incubation',
      badgeColor: 'bg-secondary/30 text-slate-900 border-secondary/60',
    },
    {
      title: 'Instant Ground Desk Scanner',
      desc: 'Live RFID/QR badge scanning, credential checks & fast-track pass',
      icon: QrCode,
      to: '/hackathon',
      badge: 'Hardware Sync',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      scrolled
        ? 'bg-white/98 backdrop-blur-xl shadow-md border-b border-slate-200/90'
        : 'bg-white border-b border-slate-200/80 shadow-xs'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
          {/* Brand Logo - Left (dynamically scales when scrolled) */}
          <BrandLogo scrolled={scrolled} />

          {/* Desktop Navigation Links - Centered, Clean & Perfectly Aligned */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <NavItem to="/">Home</NavItem>

            {/* Services Dropdown Menu (Hackathon Portal, Coding Assessment, Internships) */}
            <div
              ref={servicesRef}
              className="relative flex items-center"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => {
                setServicesDropdownOpen(false);
                setInternshipsSubOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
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
                <div className={`absolute ${scrolled ? 'top-[44px]' : 'top-[48px]'} left-1/2 -translate-x-1/2 w-[560px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.18),0_4px_16px_rgba(15,23,42,0.08)] border border-slate-200 p-5 z-[100] animate-in fade-in slide-in-from-top-2 duration-150`}>
                  <div className="w-3 h-3 bg-white border-t border-l border-slate-200 rotate-45 absolute -top-1.5 left-1/2 -translate-x-1/2" />

                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                      <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                        HACKPRO CORE SERVICES
                      </span>
                    </div>
                    <span className="text-[10px] font-bold bg-blue-50 text-primary border border-blue-200 px-2.5 py-0.5 rounded-full">
                      3 Core Pillars
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {serviceItems.map((svc, idx) => {
                      const IconComponent = svc.icon;
                      if (!svc.hasAudienceSub) {
                        return (
                          <Link
                            key={idx}
                            to={svc.to}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white hover:bg-slate-50 transition-all duration-200 border border-slate-100 hover:border-slate-200 group shadow-xs"
                          >
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-200">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-900 group-hover:text-primary transition">
                                  {svc.title}
                                </span>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${svc.badgeColor}`}>
                                  {svc.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{svc.desc}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition shrink-0" />
                          </Link>
                        );
                      }

                      // Internships item: clicking toggles For Candidates, For Educators, For Corporates
                      return (
                        <div
                          key={idx}
                          className="rounded-2xl border border-blue-200/80 bg-blue-50/30 p-3.5 transition-all"
                        >
                          <button
                            type="button"
                            onClick={() => setInternshipsSubOpen(!internshipsSubOpen)}
                            className="w-full flex items-center gap-3.5 text-left cursor-pointer group focus:outline-none"
                          >
                            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-slate-900 group-hover:text-primary transition">
                                    {svc.title}
                                  </span>
                                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${svc.badgeColor}`}>
                                    {svc.badge}
                                  </span>
                                </div>
                                <ChevronDown
                                  className={`w-4 h-4 text-primary transition-transform duration-200 ${
                                    internshipsSubOpen ? 'rotate-180' : ''
                                  }`}
                                />
                              </div>
                              <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{svc.desc}</p>
                            </div>
                          </button>

                          {/* 3 Audience Differentiations (Revealed when Internships is clicked) */}
                          {internshipsSubOpen && (
                            <div className="mt-3 pt-3 border-t border-blue-200/60 space-y-2.5 animate-in fade-in duration-150">
                              <div className="grid grid-cols-3 gap-2">
                                {internshipAudiences.map((aud) => {
                                  const AudIcon = aud.icon;
                                  return (
                                    <Link
                                      key={aud.title}
                                      to={aud.to}
                                      onClick={() => {
                                        setServicesDropdownOpen(false);
                                        setInternshipsSubOpen(false);
                                      }}
                                      className="p-2.5 rounded-xl bg-white hover:bg-primary hover:text-white border border-slate-200 hover:border-primary transition group flex flex-col gap-1 shadow-xs"
                                    >
                                      <div className="flex items-center gap-1.5">
                                        <AudIcon className="w-3.5 h-3.5 text-primary group-hover:text-secondary shrink-0" />
                                        <span className="text-[11px] font-bold text-slate-900 group-hover:text-white leading-tight">
                                          {aud.title}
                                        </span>
                                      </div>
                                      <span className="text-[10px] text-slate-500 group-hover:text-blue-100 leading-tight">
                                        {aud.desc}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                              <Link
                                to={svc.to}
                                onClick={() => {
                                  setServicesDropdownOpen(false);
                                  setInternshipsSubOpen(false);
                                }}
                                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-primary text-[11px] font-bold text-primary transition"
                              >
                                <span>Explore Complete Internships Overview, FAQs &amp; Form</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Features Dropdown Menu */}
            <div
              ref={featuresRef}
              className="relative flex items-center"
              onMouseEnter={() => setFeaturesDropdownOpen(true)}
              onMouseLeave={() => setFeaturesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setFeaturesDropdownOpen(!featuresDropdownOpen)}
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

              {/* Solid Theme-Matched Features Dropdown Card (100% Opaque bg-white) */}
              {featuresDropdownOpen && (
                <div className={`absolute ${scrolled ? 'top-[44px]' : 'top-[48px]'} left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.18),0_4px_16px_rgba(15,23,42,0.08)] border border-slate-200 p-5 z-[100] animate-in fade-in slide-in-from-top-2 duration-150`}>
                  {/* Top Pointer Notch */}
                  <div className="w-3 h-3 bg-white border-t border-l border-slate-200 rotate-45 absolute -top-1.5 left-1/2 -translate-x-1/2" />

                  {/* Dropdown Header */}
                  <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 relative z-10">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                      <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                        PLATFORM CAPABILITIES & MODULES
                      </span>
                    </div>
                    <span className="text-[10px] font-bold bg-primary text-white px-2.5 py-0.5 rounded-full shadow-xs">
                      SLA Guaranteed
                    </span>
                  </div>

                  {/* 2x2 Feature Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative z-10">
                    {featureItems.map((item, idx) => {
                      const IconComponent = item.icon;
                      return (
                        <Link
                          key={idx}
                          to={item.to}
                          onClick={() => setFeaturesDropdownOpen(false)}
                          className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white hover:bg-slate-50 transition-all duration-200 border border-slate-100 hover:border-slate-200 group relative shadow-xs"
                        >
                          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white group-hover:scale-105 transition-all duration-200 shadow-xs">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-primary transition leading-snug">
                                {item.title}
                              </span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${item.badgeColor}`}>
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 mt-1 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>

                  {/* Dropdown Footer Strip (Solid light theme) */}
                  <div className="mt-3.5 p-3 px-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="text-[11px] text-slate-600 font-medium">Looking for custom hardware or on-premise servers?</span>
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
              )}
            </div>

            <NavItem to="/how-it-works">Workflow</NavItem>
            <NavItem to="/about">About Us</NavItem>
          </nav>

          {/* User Profile / Auth Actions - Right (Standardized h-10 alignment) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {isAuthenticated ? (
              /* Logged-in Profile Badge */
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="h-10 flex items-center gap-2.5 px-3 rounded-full border border-slate-200 bg-white hover:border-primary transition shadow-xs"
                >
                  <img
                    src={user.avatar || (user.gender === 'female' ? '/f.png' : '/m.png')}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border border-primary bg-slate-100"
                    onError={(e) => {
                      e.target.src = user?.gender === 'female' ? '/f.png' : '/m.png';
                    }}
                  />
                  <div className="text-left text-xs">
                    <div className="font-semibold text-slate-800 leading-tight">
                      {formatDisplayName(user.name)}
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium">{user.role}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Profile Dropdown */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-1">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <div className="text-xs font-bold text-slate-900">
                        {formatDisplayName(user.name)}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                      <div className="text-[10px] text-primary font-semibold mt-0.5">{user.institution}</div>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary-50 rounded-lg"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>My Profile & Avatar</span>
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                        <span>Event Blueprints</span>
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg text-left"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            <Link to="/contact">
              <Button variant="primary" className="h-10 px-5 text-sm font-semibold shadow-md shadow-primary/20">
                Schedule Walkthrough
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              to="/contact"
              className="p-2 rounded-lg text-slate-600 hover:text-primary"
            >
              <User className="w-5 h-5 text-primary" />
            </Link>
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
            <NavItem to="/" onClick={() => setMobileMenuOpen(false)}>Home</NavItem>

            {/* Mobile Services Collapsible Accordion */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between py-2 text-sm font-medium text-slate-700"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-2 space-y-2 border-l-2 border-primary/30 my-1 bg-slate-50/60 rounded-r-xl">
                  <Link
                    to="/hackathon"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5"
                  >
                    <div className="text-xs font-bold text-slate-800">Hackathon Portal</div>
                    <div className="text-[10px] text-slate-500">Registration, QR check-in &amp; live judging</div>
                  </Link>
                  <Link
                    to="/coding-exams"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5"
                  >
                    <div className="text-xs font-bold text-slate-800">Coding Assessment</div>
                    <div className="text-[10px] text-slate-500">Proctored 40+ language evaluation engine</div>
                  </Link>
                  <div className="pt-1 border-t border-slate-200/70">
                    <Link
                      to="/internships"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 text-xs font-bold text-primary"
                    >
                      Internships Overview →
                    </Link>
                    <div className="pl-2.5 space-y-1 mt-1">
                      {internshipAudiences.map((aud) => (
                        <Link
                          key={aud.title}
                          to={aud.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-[11px] font-medium text-slate-700 hover:text-primary"
                        >
                          • {aud.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Features Collapsible Accordion */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setMobileFeaturesOpen(!mobileFeaturesOpen)}
                className="w-full flex items-center justify-between py-2 text-sm font-medium text-slate-700"
              >
                <span>Features & Services</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileFeaturesOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileFeaturesOpen && (
                <div className="pl-4 pr-2 py-2 space-y-2 border-l-2 border-primary/30 my-1 bg-slate-50/60 rounded-r-xl">
                  {featureItems.map((item, idx) => (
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

            <NavItem to="/how-it-works" onClick={() => setMobileMenuOpen(false)}>Workflow</NavItem>
            <NavItem to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</NavItem>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            {isAuthenticated && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-primary" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{user.name}</div>
                    <div className="text-[10px] text-slate-500">{user.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Logout
                </button>
              </div>
            )}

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
