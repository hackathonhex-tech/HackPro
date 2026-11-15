import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/templates/PageHeader';
import Button from '../components/atoms/Button';
import FeatureCard from '../components/molecules/FeatureCard';
import CodeRunnerSimulator from '../components/organisms/CodeRunnerSimulator';
import { Code2, ShieldAlert, Monitor, Trophy, Database, FileSpreadsheet } from 'lucide-react';

export default function CodingExamsPage() {
  return (
    <div>
      <PageHeader
        badge="Scalable Compiler & Examination Engine"
        title={
          <>
            Conduct Coding Competitions & <span className="text-primary font-extrabold">Exams with Absolute Integrity.</span>
          </>
        }
        subtitle="Whether you need a 3,000-student preliminary knockout contest for a college hackathon or a proctored university semester exam, our isolated sandbox executes code securely with sub-second feedback and anti-cheat shields."
      >
        <div className="flex flex-wrap gap-4">
          <Link to="/contact">
            <Button variant="primary">Book Coding Exam Demo</Button>
          </Link>
          <a href="#interactive-compiler">
            <Button variant="secondary">Try Compiler Sandbox &darr;</Button>
          </a>
        </div>
      </PageHeader>

      {/* Interactive Sandbox Section */}
      <section id="interactive-compiler" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">Interactive Sandbox</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">Live Code Evaluation Simulation</h2>
            <p className="text-slate-600 text-sm mt-2">Test how our backend validates Python, Java, and JavaScript solutions against hidden test cases with sub-second latency.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <CodeRunnerSimulator />
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">System Specifications</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">Built for Extreme Scale & Fair Play</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Code2 className="w-5 h-5" />}
              number="01"
              title="Python, Java & JavaScript Sandbox"
              description="Dedicated Docker container runners for Python 3.12, Java 21 OpenJDK, and Node.js 20 LTS. Each submission executes in an isolated environment with strict 0.5 vCPU and 256MB memory caps."
            />
            <FeatureCard
              icon={<ShieldAlert className="w-5 h-5" />}
              number="02"
              title="AI & AST Plagiarism Detection"
              description="Our Abstract Syntax Tree parser detects code structure matching even when students rename variables, change loops to recursion, or remove comments."
            />
            <FeatureCard
              icon={<Monitor className="w-5 h-5" />}
              number="03"
              title="Full-Screen Lockdown & Proctoring"
              description="Detect tab switches, external monitor connections, keyboard copy/paste injection, and record webcam face presence snapshots during official exams."
            />
            <FeatureCard
              icon={<Trophy className="w-5 h-5" />}
              number="04"
              title="Real-Time Live Leaderboard"
              description="Configurable scoring modes: ACM-ICPC penalty rules, partial points per test-case, or sprint speed bonuses. Optional leaderboard freeze during the final 30 minutes."
            />
            <FeatureCard
              icon={<Database className="w-5 h-5" />}
              number="05"
              title="Curated Problem Bank or Custom Uploads"
              description="Choose from our pre-tested bank of 2,500+ data structures, algorithms, and system design questions, or upload your own confidential questions with custom test-case generators."
            />
            <FeatureCard
              highlight
              icon={<FileSpreadsheet className="w-5 h-5" />}
              number="06"
              title="Instant Exam Analytics Export"
              description="Download comprehensive student performance sheets, compilation error distribution, time spent per problem, and student code diffs for university records."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
