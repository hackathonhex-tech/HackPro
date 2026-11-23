import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function ScopeEstimator({ onScopeChange }) {
  const [participants, setParticipants] = useState(500);
  const [modules, setModules] = useState([
    { id: 'm1', label: 'Pre-Event Custom Registration & Team Formation', checked: true },
    { id: 'm2', label: 'On-Site QR Attendance Desk & Fast Scanner', checked: true },
    { id: 'm3', label: 'Synchronized Problem Statement Release Portal', checked: true },
    { id: 'm4', label: 'Multi-Language Coding Competition / Exam Engine', checked: false },
    { id: 'm5', label: 'Deliverable Submissions, Judging & Product Incubation', checked: true },
  ]);

  const toggleModule = (id) => {
    const updated = modules.map((m) => (m.id === id ? { ...m, checked: !m.checked } : m));
    setModules(updated);
    if (onScopeChange) onScopeChange({ participants, modules: updated });
  };

  const handleSlider = (e) => {
    const val = parseInt(e.target.value);
    setParticipants(val);
    if (onScopeChange) onScopeChange({ participants: val, modules });
  };

  const estMinutes = Math.max(12, Math.round(participants / 18));
  const activeCount = modules.filter((m) => m.checked).length;
  const specialists = Math.max(2, Math.ceil(participants / 250));

  return (
    <div className="card-soft p-6 sm:p-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span>Scope & Resource Estimator</span>
        </h2>
        <span className="text-xs text-primary font-semibold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
          Live Estimator
        </span>
      </div>

      {/* Slider */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs text-slate-600 font-semibold">Expected Participants:</label>
          <span className="text-lg font-bold text-primary">{participants.toLocaleString()} Participants</span>
        </div>
        <input
          type="range"
          min="100"
          max="3000"
          step="50"
          value={participants}
          onChange={handleSlider}
          className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-lg"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>100</span>
          <span>1,000</span>
          <span>2,000</span>
          <span>3,000+</span>
        </div>
      </div>

      {/* Modules */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <label className="text-xs text-slate-600 font-semibold block mb-3">Select Event Modules:</label>
        <div className="space-y-3 text-sm">
          {modules.map((m) => (
            <label key={m.id} className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={m.checked}
                onChange={() => toggleModule(m.id)}
                className="mt-1 w-4 h-4 accent-primary rounded"
              />
              <span className="text-slate-700">{m.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Summary Box */}
      <div className="mt-6 p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
        <div className="text-xs text-slate-500 font-semibold">Operational Projection:</div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-700">Estimated Check-in Time:</span>
          <span className="text-primary font-bold">~{estMinutes} mins for 100% check-in</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-700">Dedicated Technical Lead:</span>
          <span className="text-slate-900 font-semibold">{specialists} Dedicated Ops Specialists</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-700">Active Scope:</span>
          <span className="text-primary font-semibold">{activeCount} Modules Selected</span>
        </div>
      </div>

      {/* WhatsApp Link */}
      <div className="mt-6 pt-6 border-t border-slate-200 space-y-3">
        <div className="text-xs text-slate-500 font-semibold">Prefer Direct Communication?</div>
        <a
          href="https://wa.me/919344762815?text=Hello%20HackPro%20Team,%20I%20am%20planning%20a%20hackathon%20and%20need%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center justify-center gap-2 transition shadow-sm"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Instant Chat on WhatsApp (+91 93447 62815)</span>
        </a>
      </div>
    </div>
  );
}
