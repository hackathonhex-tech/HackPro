import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import StepTimelineCard from '../components/molecules/StepTimelineCard';
import FaqAccordionItem from '../components/molecules/FaqAccordionItem';

export default function HowItWorksPage() {
  const faqs = [
    {
      q: 'What happens if campus Wi-Fi or internet goes down during entrance check-in?',
      a: 'Our QR scanner client caches the entire encrypted participant roster locally. Check-in operations continue offline with zero latency, and changes automatically push to the cloud the moment connectivity resumes.',
    },
    {
      q: 'Can we host multiple parallel problem statement tracks (e.g. AI, Web3, IoT)?',
      a: 'Yes. You can configure unlimited tracks with track-specific problem attachments, independent mentor assignments, and isolated judging leaderboards.',
    },
    {
      q: 'How do you handle coding exam compiler scale during peak submission surges?',
      a: 'Our execution engine runs on auto-scaling worker nodes. Code submissions are placed into a high-throughput queue with isolated Docker workers, guaranteeing evaluation results in under 2 seconds even with 5,000+ simultaneous coders.',
    },
    {
      q: 'Who owns the IP of deliverables converted in your Product Incubation pipeline?',
      a: 'The intellectual property remains 100% with the student creators and the host institution or corporate sponsor according to your pre-agreed event charter. We serve strictly as technical auditors, accelerators, and incubation facilitators.',
    },
  ];

  return (
    <div>
      <PageHeader
        badge="Structured Deployment Plan"
        title={
          <>
            How HackPro Deploys at <span className="text-primary font-extrabold">Your Institution.</span>
          </>
        }
        subtitle="From the initial kickoff call to post-event incubation handover, here is the exact chronological timeline of how we handle your platform, server clusters, on-ground hardware, and deliverables."
      />

      {/* Timeline */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 hero-animate-1">
          <div className="space-y-12 relative before:absolute before:inset-0 before:left-6 md:before:left-1/2 before:w-0.5 before:bg-blue-200">
            <StepTimelineCard
              stageNumber="01"
              timeTag="T-30 Days"
              title="Kickoff & Custom Portal Configuration"
              description="We provision your dedicated subdomain, integrate college logos and sponsors, configure team size boundaries, and activate payment gateway or scholarship criteria."
              isLeft={true}
            />
            <StepTimelineCard
              stageNumber="02"
              timeTag="T-14 Days"
              title="Shortlisting & Encrypted QR Pass Dispatch"
              description="Automated scoring filters or coding preliminary rounds determine the shortlisted teams. Every finalist is issued an encrypted dynamic QR code on their dashboard and WhatsApp."
              isLeft={false}
            />
            <StepTimelineCard
              stageNumber="03"
              timeTag="T-0 (Event Morning)"
              title="On-Ground QR Check-in & Badge Sync"
              description="Our hardware and scanner app authenticate attendees in 1.2s. Offline sync ensures that even if local campus Wi-Fi drops, entry desk lines never freeze."
              isLeft={true}
              highlight={true}
            />
            <StepTimelineCard
              stageNumber="04"
              timeTag="Hour 0 to Hour 24/36"
              title="Problem Statement Release & Checkpoints"
              description="Problem statements unlock on synchronized countdown. Milestone checkpoint reviews (Ideation, Architecture, Prototype) are graded in real-time by assigned mentors."
              isLeft={false}
            />
            <StepTimelineCard
              stageNumber="05"
              timeTag="Hour 24+"
              title="Deliverable Ingestion & Multi-Judge Scoring"
              description="Strict cut-off lock on GitHub commits, video demos, and slide uploads. Judges receive normalized evaluation sheets that prevent personal grading bias."
              isLeft={true}
            />
            <StepTimelineCard
              stageNumber="06"
              timeTag="T+7 Days & Beyond"
              title="Product Incubation & Seed Connect"
              description="Winning codebases are handed over to our incubation pipeline for code refactoring, IP governance, and matching with startup grants."
              isLeft={false}
              highlight={true}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">Frequently Asked Questions</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">Technical & Operational Inquiries</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <FaqAccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white">Ready to Map Out Your Event Timeline?</h2>
          <p className="text-blue-100 mt-2 text-base">Get in touch to lock in your preferred dates and portal setup.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent">Build Event Plan & Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
