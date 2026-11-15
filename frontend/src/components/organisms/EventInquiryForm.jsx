import React, { useState } from 'react';
import { submitEventInquiry } from '../../services/api';
import Input from '../atoms/Input';
import Select from '../atoms/Select';
import Textarea from '../atoms/Textarea';
import Button from '../atoms/Button';
import { Loader2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function EventInquiryForm({ scopeData }) {
  const [formData, setFormData] = useState({
    fullName: '',
    institution: '',
    email: '',
    phone: '',
    eventType: 'On-Campus Collegiate Hackathon (24h/36h)',
    targetDate: '',
    specificRequirements: '',
  });

  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const eventTypeOptions = [
    'On-Campus Collegiate Hackathon (24h/36h)',
    'Corporate Innovation & Hack Day',
    'University Semester Coding Practical Exam',
    'Preliminary Knockout Coding Challenge',
    'Virtual / Hybrid Pan-India Hackathon',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...formData,
      expectedParticipants: scopeData?.participants || 500,
      selectedModules: scopeData?.modules?.filter((m) => m.checked).map((m) => m.label) || [],
    };

    await submitEventInquiry(payload);
    setLoading(false);
    setSuccessModal(true);
    setFormData({
      fullName: '',
      institution: '',
      email: '',
      phone: '',
      eventType: 'On-Campus Collegiate Hackathon (24h/36h)',
      targetDate: '',
      specificRequirements: '',
    });
  };

  return (
    <>
      <div className="card-soft p-6 sm:p-10">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Event Architecture Request</h2>
            <p className="text-xs text-slate-500 mt-1">Receive a formal operational proposal and SLA contract within 2 hours.</p>
          </div>
          <span className="text-xs text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full font-semibold border border-emerald-200">
            2-Hr SLA Guarantee
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Your Full Name"
              required
              placeholder="e.g. Prof. Sundar / Aditi Rao"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
            <Input
              label="Institution / Company"
              required
              placeholder="e.g. SRM University / TechCorp Labs"
              value={formData.institution}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Official Email Address"
              type="email"
              required
              placeholder="name@college.edu / name@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Input
              label="Phone / WhatsApp Number"
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Primary Event Type"
              options={eventTypeOptions}
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
            />
            <Input
              label="Target Event Date"
              placeholder="e.g. Next Month / Oct 2026"
              value={formData.targetDate}
              onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
            />
          </div>

          <Textarea
            label="Specific Requirements or Pain Points"
            placeholder="Tell us about specific needs (e.g. need offline QR scanners for 800 students, custom problem statements, or incubator funding connections)..."
            value={formData.specificRequirements}
            onChange={(e) => setFormData({ ...formData, specificRequirements: e.target.value })}
          />

          <div className="pt-2">
            <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Registering Event with Next.js Backend...
                </>
              ) : (
                <>
                  <span>Submit Event Plan for Immediate Review</span>
                  <ArrowRight className="w-4 h-4 text-secondary ml-2" />
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-slate-500 text-center mt-2">
            🔒 Your contact information is never shared with third parties. Used strictly for event scoping and blueprint delivery.
          </p>
        </form>
      </div>

      {/* Confirmation Modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white max-w-md w-full p-8 rounded-2xl border border-slate-200 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Event Plan Received</h3>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              Thank you for trusting HackPro. The inquiry has been recorded in our NoSQL database. You will receive an initial feasibility review and calendar invite within <strong>2 hours</strong>.
            </p>
            <div className="mt-6">
              <Button variant="primary" fullWidth onClick={() => setSuccessModal(false)}>
                Return to Platform
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
