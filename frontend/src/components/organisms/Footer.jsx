import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 text-sm text-slate-500 w-full">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1 */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo.png" alt="HACKPRO Logo" className="h-8 w-auto object-contain" />
              <span className="text-2xl font-bold text-slate-900">
                HACK<span className="text-primary">PRO</span>
              </span>
            </Link>
            <p className="mt-3 text-xs text-slate-500 leading-relaxed font-normal">
              Complete technical operations engine for collegiate hackathons, enterprise hack days, and proctored coding assessments.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> System Operational 24/7
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-slate-900 font-semibold text-xs uppercase tracking-wider mb-4">Core Services</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/hackathon" className="hover:text-primary transition">Hackathon Portal</Link></li>
              <li><Link to="/coding-exams" className="hover:text-primary transition">Coding Assessment Engine</Link></li>
              <li><Link to="/internships" className="hover:text-primary transition">Engineering Internships</Link></li>
              <li><Link to="/product-incubation" className="hover:text-primary transition">Deliverable Incubation</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-slate-900 font-semibold text-xs uppercase tracking-wider mb-4">Company &amp; Pathways</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/internships?audience=candidates" className="hover:text-primary transition">Internships for Candidates</Link></li>
              <li><Link to="/internships?audience=educators" className="hover:text-primary transition">Campus &amp; Educator Nominations</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary transition">Workflow Architecture</Link></li>
              <li><Link to="/about" className="hover:text-primary transition">About Our Engineering</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition">Book an On-Site Demo</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-slate-900 font-semibold text-xs uppercase tracking-wider mb-4">Contact Desk</h4>
            <p className="text-xs text-slate-600">Direct inquiries for hackathons and competitive exams:</p>
            <a href="mailto:sarvanan@hackpro.in" className="text-xs text-primary font-semibold mt-2 block hover:underline">sarvanan@hackpro.in</a>
            <a href="tel:+919344762815" className="text-xs text-slate-500 mt-1 block hover:text-slate-800">Phone No: +91 9344762815</a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <div>&copy; 2026 HACKPRO Technologies. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
