import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import FeatureCard from '../components/molecules/FeatureCard';
import { getIncubationProjects } from '../services/api';

export default function ProductIncubationPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await getIncubationProjects();
      if (res && res.data) {
        setProjects(res.data);
      }
    }
    load();
  }, []);

  return (
    <div>
      <PageHeader
        badge="Post-Event Incubation & Productization"
        title={
          <>
            Converting Raw Hackathon Deliverables into <span className="text-primary font-extrabold">Shipped Products.</span>
          </>
        }
        subtitle="The true return on investment for colleges and hackathon sponsors is not just a weekend certificate—it is creating enduring technology. We provide a post-hackathon incubation system that audits, refactors, and guides top team deliverables into viable MVPs and funded ventures."
      >
        <Link to="/contact">
          <Button variant="primary">Set Up Incubation for Your Event</Button>
        </Link>
      </PageHeader>

      {/* 4-Phase Process */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16 hero-animate-1">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">The Transformation Engine</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">From 24-Hour Code to Production Grade</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 hero-animate-2">
            <FeatureCard
              number="01"
              badge="Week 1: Post-Event"
              title="Automated Code & Architecture Audit"
              description="Hackathon code is famously rushed. Our automated pipelines scan the top submissions for security vulnerabilities, hardcoded API keys, unindexed database queries, and architectural bottlenecks, generating an instant Production Readiness Score."
              footer={
                <div className="flex flex-wrap gap-2 text-xs text-primary font-medium">
                  <span>• Docker Containerization</span>
                  <span>• Secret Key Sanitization</span>
                  <span>• CI/CD Pipeline</span>
                </div>
              }
            />
            <FeatureCard
              number="02"
              badge="Weeks 2–4"
              title="90-Day MVP Roadmap & User Testing"
              description="We work with the winning teams to distill their hackathon pitch into a concrete 90-day execution spec: identifying true product-market fit, establishing user testing cohorts on campus, and prioritizing core features over demo eye-candy."
              footer={
                <div className="flex flex-wrap gap-2 text-xs text-primary font-medium">
                  <span>• User Flow Diagrams</span>
                  <span>• Cloud Credits Support</span>
                  <span>• Sprint Roadmaps</span>
                </div>
              }
            />
            <FeatureCard
              number="03"
              badge="Month 2"
              title="IP Governance & College Incubation Handshake"
              description="Eliminate legal ambiguity. We help student creators and institutions establish clear intellectual property ownership agreements, licensing structures, and seamless onboarding into university entrepreneurship cells."
              footer={
                <div className="flex flex-wrap gap-2 text-xs text-primary font-medium">
                  <span>• Clean IP Assignment</span>
                  <span>• Incorporation Support</span>
                  <span>• Mentor Matching</span>
                </div>
              }
            />
            <FeatureCard
              highlight
              number="04"
              badge="Month 3+"
              title="Investor Demo Day & Grant Pipeline"
              description="The finished product is connected to our curated network of angel syndicates, corporate innovation funds, and government grant programs (such as Startup India, NIDHI Prayas, and global seed funds)."
              footer={
                <div className="flex flex-wrap gap-2 text-xs text-primary font-semibold">
                  <span>• Investor Pitch Deck</span>
                  <span>• Live Seed Demo Day</span>
                  <span>• Commercial Pilot Contracts</span>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* Real Incubation Projects */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">Proof of Concept</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">From Hackathon Deliverables to Real Products</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <div key={idx} className="card-soft rounded-2xl p-6">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-3 font-medium">
                  <span>Track: {proj.track}</span>
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {proj.statusBadge}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-slate-900">{proj.projectName}</h4>
                <p className="text-slate-600 text-xs mt-2 leading-relaxed">{proj.description}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-500">Milestone:</span>
                  <span className="text-emerald-700 font-semibold">{proj.grantStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
