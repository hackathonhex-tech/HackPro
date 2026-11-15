import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import FeatureCard from '../components/molecules/FeatureCard';

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="Engineering Culture & Mission"
        title={
          <>
            We Built the Platform We <span className="text-primary font-extrabold">Wished Existed.</span>
          </>
        }
        subtitle="As former competitive programmers, hackathon organizers, and systems engineers, we spent years watching brilliant technical events ruined by server crashes, check-in gate queues, leaked problem statements, and projects that got abandoned after the weekend."
      />

      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 hero-animate-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              number="01"
              title="Zero Tolerance for Downtime"
              description="During a hackathon or exam, a 5-minute outage creates panic. Our architecture is built with distributed auto-scaling and local offline resilience: attendance scanning never stops, even during total internet blackouts."
            />
            <FeatureCard
              number="02"
              title="Absolute Academic Integrity"
              description="From abstract syntax tree (AST) code plagiarism analysis to randomized hidden test suites and blind judging dashboards, our system ensures the true best engineers win."
            />
            <FeatureCard
              highlight
              number="03"
              title="Real-World Product Impact"
              description="We don't abandon participants after prizes are handed out. Our post-hackathon incubation pipeline actively helps institutions turn weekend student code into live, funded startups."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white">Partner with HackPro for Your Next Event</h2>
          <p className="text-blue-100 mt-2 text-base">We assist collegiate technical clubs, university administrations, and corporate engineering leaders.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent">Contact Our Engineering Desk</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
