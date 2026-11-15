import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import FeatureCard from '../components/molecules/FeatureCard';
import { UserCheck, Users, QrCode, ShieldAlert, Clock, Award } from 'lucide-react';

export default function HackathonPage() {
  return (
    <div>
      <PageHeader
        badge="End-to-End Hackathon Infrastructure"
        title={
          <>
            Every Hackathon Step. <span className="text-primary font-extrabold">Zero Friction.</span>
          </>
        }
        subtitle="Say goodbye to spreadsheet registration chaos, long entrance lines, leaked problem statements, and judging arguments. We provide the complete digital backbone and on-ground check-in hardware support."
      >
        <div className="flex flex-wrap gap-4">
          <Link to="/contact">
            <Button variant="primary">Request Hackathon Setup</Button>
          </Link>
          <a href="#stages">
            <Button variant="secondary">View Operational Stages &darr;</Button>
          </a>
        </div>
      </PageHeader>

      <section id="stages" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          
          {/* Stage 1 */}
          <div className="mb-20 hero-animate-1">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-xl bg-primary text-white font-bold text-base flex items-center justify-center shadow-sm">01</span>
              <div>
                <span className="text-xs font-semibold text-primary">Stage One</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Pre-Event Registration & Team Curation</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard
                icon={<UserCheck className="w-5 h-5" />}
                title="Custom Branded Portal"
                description="Whitelabeled domain with college and sponsor branding, customized application forms, eligibility filters, and automated confirmations."
              />
              <FeatureCard
                icon={<Users className="w-5 h-5" />}
                title="Dynamic Team Formation"
                description="Enforce strict team rules (e.g., 2–4 members, inter-college combinations, gender diversity rules) with single-invite join links."
              />
              <FeatureCard
                icon={<QrCode className="w-5 h-5" />}
                title="Encrypted Digital QR Passes"
                description="Every confirmed participant receives an encrypted digital QR pass sent via email/WhatsApp for rapid verification at the entry desk."
              />
            </div>
          </div>

          {/* Stage 2 */}
          <div className="mb-20 hero-animate-2">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-xl bg-blue-100 text-primary font-bold text-base flex items-center justify-center border border-blue-200">02</span>
              <div>
                <span className="text-xs font-semibold text-primary">Stage Two</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Live Operations, QR Attendance & Problem Release</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <FeatureCard
                  icon={<Clock className="w-5 h-5" />}
                  title="Sub-Second QR Attendance Desk"
                  description="Our high-speed scanner app works on any Android/iOS device or USB barcode gun. Scan 500+ participants in under 15 minutes with multi-lane check-in, real-time desk sync, and badge printing tags."
                />
                <FeatureCard
                  icon={<ShieldAlert className="w-5 h-5" />}
                  title="Synchronized Problem Statement Release"
                  description="Eliminate early leaks and bias. Problem statements unlock simultaneously for all checked-in teams with a live countdown timer, attachments, and track locks."
                />
              </div>

              {/* Console graphic */}
              <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl hero-float">
                <div className="text-xs text-secondary font-semibold">Organizer Command Center</div>
                <div className="mt-5 space-y-4">
                  <div className="p-3.5 bg-slate-800 rounded-xl border border-slate-700 flex justify-between items-center text-sm">
                    <span className="text-slate-400">Total Check-in Velocity:</span>
                    <span className="text-secondary font-semibold">42 scans / min</span>
                  </div>
                  <div className="p-3.5 bg-slate-800 rounded-xl border border-slate-700 flex justify-between items-center text-sm">
                    <span className="text-slate-400">Problem Statement Reveal:</span>
                    <span className="text-emerald-400 font-semibold">Unlocked (100% Synced)</span>
                  </div>
                  <div className="p-3.5 bg-slate-800 rounded-xl border border-slate-700 flex justify-between items-center text-sm">
                    <span className="text-slate-400">Active Teams on Floor:</span>
                    <span className="text-white font-semibold">128 Teams (512 Devs)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="hero-animate-3">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-xl bg-primary text-white font-bold text-base flex items-center justify-center shadow-sm">03</span>
              <div>
                <span className="text-xs font-semibold text-primary">Stage Three</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Submissions, Multi-Judge Scoring & Incubation Handover</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard
                icon={<Award className="w-5 h-5" />}
                title="Airtight Submissions"
                description="Participants submit GitHub repository URL, YouTube video demo, live URL, and PDF slide decks with automatic deadline cutoffs and file validations."
              />
              <FeatureCard
                icon={<Award className="w-5 h-5" />}
                title="Blind / Rubric Judging"
                description="Judges receive individual evaluation dashboards with weighted criteria (Innovation, Execution, UI/UX, Presentation) with normalized aggregate scoring."
              />
              <FeatureCard
                highlight
                badge="Exclusive"
                title="Product Pipeline"
                description="Direct transfer to our Deliverables to Products Hub. We help colleges and sponsors take winning projects into production incubation."
                footer={
                  <Link to="/product-incubation" className="text-primary text-xs font-semibold hover:underline">
                    Explore Incubation Pipeline &rarr;
                  </Link>
                }
              />
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white">Planning a Hackathon for Your College or Organization?</h2>
          <p className="text-blue-100 mt-3 text-base">Let our engineers configure the portal, scan equipment, and problem distribution for you.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent">Get Custom Hackathon Setup</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
