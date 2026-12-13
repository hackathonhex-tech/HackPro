import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Upload,
  FileText,
  Send,
  GraduationCap,
  UserCheck,
} from 'lucide-react';
import { submitInternshipApplication } from '../../services/api';

const TRACK_OPTIONS = [
  'Full-Stack Development',
  'AI / ML & Applied GenAI',
  'Cloud & DevOps Engineering',
  'Java & Spring Boot Backend',
  'Python & Data Engineering',
  'Cybersecurity & AppSec',
  'Mobile App Development',
];

const DEGREE_OPTIONS = [
  'B.E. / B.Tech',
  'B.Sc. / BCA',
  'M.E. / M.Tech',
  'M.Sc. / MCA',
  'Diploma / Polytechnic',
  'Other',
];

const YEAR_OPTIONS = [
  '1st year',
  '2nd year',
  '3rd year',
  '4th year / Final year',
  'Recent Graduate',
];

const DURATION_OPTIONS = [
  '4 weeks',
  '6 weeks',
  '8 weeks',
  '12 weeks',
  '6 months',
];

const WORK_MODE_OPTIONS = ['Remote', 'Hybrid', 'On-site'];

export default function InternshipApplicationForm({ initialType = 'student', initialTrack = 'Full-Stack Development' }) {
  const [applicationType, setApplicationType] = useState(initialType);
  const [loading, setLoading] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    nominatorName: '',
    nominatorDesignation: '',
    nominatorEmail: '',
    fullName: '',
    email: '',
    mobile: '+91 ',
    cityState: '',
    college: '',
    degree: 'B.E. / B.Tech',
    branch: '',
    currentYear: '1st year',
    graduationYear: '',
    cgpa: '',
    preferredTrack: initialTrack,
    secondChoice: 'No preference',
    duration: '4 weeks',
    earliestStartDate: '',
    workMode: 'Remote',
    preferredLocation: '',
    keySkills: '',
    githubUrl: '',
    linkedinUrl: '',
    hackproId: '',
    resumeFileName: '',
    resumeFileSize: 0,
    resumeBase64: '',
    motivation: '',
    consentAgreed: false,
  });

  useEffect(() => {
    setApplicationType(initialType);
  }, [initialType]);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, preferredTrack: initialTrack }));
  }, [initialTrack]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({
        ...prev,
        resumeFileName: '',
        resumeFileSize: 0,
        resumeBase64: '',
      }));
      return;
    }

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please upload your resume in PDF format only.');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('Resume PDF size must be 2 MB or less.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        resumeFileName: file.name,
        resumeFileSize: file.size,
        resumeBase64: typeof reader.result === 'string' ? reader.result : '',
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (applicationType === 'nomination') {
      if (!formData.nominatorName.trim() || !formData.nominatorEmail.trim()) {
        setErrorMsg('Please provide the faculty/coordinator nominator name and official email.');
        return;
      }
    }

    if (!formData.resumeFileName) {
      setErrorMsg('Please upload your Resume (PDF, max 2 MB).');
      return;
    }

    if (!formData.consentAgreed) {
      setErrorMsg('Please agree to the privacy consent before submitting.');
      return;
    }

    setLoading(true);
    try {
      const res = await submitInternshipApplication({
        ...formData,
        applicationType,
      });

      if (res?.success) {
        setSubmittedRecord(res.data);
      } else {
        setErrorMsg(res?.message || 'Unable to submit application. Please verify all fields.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  if (submittedRecord) {
    return (
      <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-sm text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-5 text-emerald-600">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
          Application Confirmed
        </span>
        <h3 className="text-2xl font-bold text-slate-900">
          {applicationType === 'nomination'
            ? 'Student Nomination Submitted!'
            : 'Internship Application Received!'}
        </h3>
        <p className="text-sm text-slate-600 mt-3 leading-relaxed">
          Thank you, <strong>{submittedRecord.fullName || formData.fullName}</strong>. A confirmation has been dispatched to{' '}
          <strong className="text-primary">
            {applicationType === 'nomination' ? formData.nominatorEmail : formData.email}
          </strong>
          . Shortlisted candidates receive a direct HackPro Skill Challenge link within <strong>3 working days</strong>.
        </p>

        <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs text-slate-600 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="text-slate-400 block">Reference ID</span>
            <strong className="text-slate-900 font-mono">{submittedRecord._id || 'HP-INT-CONFIRMED'}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Track &amp; Duration</span>
            <strong className="text-slate-900">
              {formData.preferredTrack} ({formData.duration})
            </strong>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedRecord(null);
            setFormData((prev) => ({
              ...prev,
              fullName: '',
              email: '',
              motivation: '',
              resumeFileName: '',
              resumeFileSize: 0,
              resumeBase64: '',
              consentAgreed: false,
            }));
          }}
          className="mt-7 px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition"
        >
          Submit Another {applicationType === 'nomination' ? 'Nomination' : 'Application'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm max-w-4xl mx-auto">
      {/* Header & Role Toggle */}
      <div className="mb-8">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Internship application
        </h3>
        <p className="text-sm text-slate-500 mt-1.5">
          Applying for yourself, or putting a student forward? Choose one to begin.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setApplicationType('student')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition border ${
              applicationType === 'student'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>I&apos;m a student — request an internship</span>
          </button>

          <button
            type="button"
            onClick={() => setApplicationType('nomination')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition border ${
              applicationType === 'nomination'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>I&apos;m nominating a student</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Optional Nominator Section when Educator / Placement Coordinator selects nomination */}
        {applicationType === 'nomination' && (
          <fieldset className="border border-blue-200 bg-blue-50/40 rounded-2xl p-5 sm:p-6">
            <legend className="px-2 text-xs font-bold text-primary uppercase tracking-wider">
              Educator / Nominator details
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
              <div>
                <label className={labelClass}>Faculty / Coordinator name *</label>
                <input
                  type="text"
                  name="nominatorName"
                  required={applicationType === 'nomination'}
                  value={formData.nominatorName}
                  onChange={handleChange}
                  placeholder="Dr. / Prof. Full Name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Designation / Role *</label>
                <input
                  type="text"
                  name="nominatorDesignation"
                  required={applicationType === 'nomination'}
                  value={formData.nominatorDesignation}
                  onChange={handleChange}
                  placeholder="TPO / HOD / Faculty Advisor"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Official college email *</label>
                <input
                  type="email"
                  name="nominatorEmail"
                  required={applicationType === 'nomination'}
                  value={formData.nominatorEmail}
                  onChange={handleChange}
                  placeholder="placement@college.edu"
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>
        )}

        {/* Section 1: Your details */}
        <fieldset className="border border-slate-200 rounded-2xl p-5 sm:p-6">
          <legend className="px-2 text-xs font-bold text-slate-800">
            {applicationType === 'nomination' ? 'Student details' : 'Your details'}
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
            <div>
              <label className={labelClass}>Student full name *</label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="As on college records"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="student@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Mobile number *</label>
              <input
                type="tel"
                name="mobile"
                required
                value={formData.mobile}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>City / state</label>
              <input
                type="text"
                name="cityState"
                value={formData.cityState}
                onChange={handleChange}
                placeholder="Chennai, Tamil Nadu"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>College / university *</label>
              <input
                type="text"
                name="college"
                required
                value={formData.college}
                onChange={handleChange}
                placeholder="Institution name"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Degree *</label>
              <select
                name="degree"
                required
                value={formData.degree}
                onChange={handleChange}
                className={inputClass}
              >
                {DEGREE_OPTIONS.map((deg) => (
                  <option key={deg} value={deg}>
                    {deg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Branch / specialisation *</label>
              <input
                type="text"
                name="branch"
                required
                value={formData.branch}
                onChange={handleChange}
                placeholder="Computer Science"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Current year *</label>
              <select
                name="currentYear"
                required
                value={formData.currentYear}
                onChange={handleChange}
                className={inputClass}
              >
                {YEAR_OPTIONS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Year of graduation *</label>
              <input
                type="text"
                name="graduationYear"
                required
                value={formData.graduationYear}
                onChange={handleChange}
                placeholder="2027"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>CGPA / percentage</label>
              <input
                type="text"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                placeholder="8.2 / 82%"
                className={inputClass}
              />
            </div>
          </div>
        </fieldset>

        {/* Section 2: Internship preferences */}
        <fieldset className="border border-slate-200 rounded-2xl p-5 sm:p-6">
          <legend className="px-2 text-xs font-bold text-slate-800">
            Internship preferences
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
            <div>
              <label className={labelClass}>Preferred track *</label>
              <select
                name="preferredTrack"
                required
                value={formData.preferredTrack}
                onChange={handleChange}
                className={inputClass}
              >
                {TRACK_OPTIONS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Second choice</label>
              <select
                name="secondChoice"
                value={formData.secondChoice}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="No preference">No preference</option>
                {TRACK_OPTIONS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Duration *</label>
              <select
                name="duration"
                required
                value={formData.duration}
                onChange={handleChange}
                className={inputClass}
              >
                {DURATION_OPTIONS.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Earliest start date *</label>
              <input
                type="date"
                name="earliestStartDate"
                required
                value={formData.earliestStartDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Work mode *</label>
              <select
                name="workMode"
                required
                value={formData.workMode}
                onChange={handleChange}
                className={inputClass}
              >
                {WORK_MODE_OPTIONS.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Preferred location (if on-site)</label>
              <input
                type="text"
                name="preferredLocation"
                value={formData.preferredLocation}
                onChange={handleChange}
                placeholder="Chennai, Pune, Bengaluru..."
                className={inputClass}
              />
            </div>

            <div className="md:col-span-3">
              <label className={labelClass}>Key skills *</label>
              <input
                type="text"
                name="keySkills"
                required
                value={formData.keySkills}
                onChange={handleChange}
                placeholder="Java, React, SQL, Python..."
                className={inputClass}
              />
            </div>
          </div>
        </fieldset>

        {/* Section 3: Proof of work */}
        <fieldset className="border border-slate-200 rounded-2xl p-5 sm:p-6">
          <legend className="px-2 text-xs font-bold text-slate-800">
            Proof of work
          </legend>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
            <div>
              <label className={labelClass}>GitHub / portfolio link</label>
              <input
                type="url"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>LinkedIn profile</label>
              <input
                type="url"
                name="linkedinUrl"
                value={formData.linkedinUrl}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>HackPro / hackathon ID (if any)</label>
              <input
                type="text"
                name="hackproId"
                value={formData.hackproId}
                onChange={handleChange}
                placeholder="e.g. HP-2026-4102"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Resume (PDF, max 2 MB) *</label>
              <label className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 cursor-pointer transition">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 shadow-xs">
                  <Upload className="w-3.5 h-3.5 text-primary" />
                  <span>Choose File</span>
                </span>
                <span className="text-xs text-slate-500 truncate flex items-center gap-1.5">
                  {formData.resumeFileName ? (
                    <>
                      <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-slate-800 font-medium">{formData.resumeFileName}</span>
                    </>
                  ) : (
                    'No file chosen'
                  )}
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="md:col-span-3">
              <label className={labelClass}>Why do you want this internship? *</label>
              <textarea
                name="motivation"
                required
                rows="3"
                value={formData.motivation}
                onChange={handleChange}
                placeholder="A project you're proud of, a hackathon you've done, or what you want to learn"
                className={inputClass}
              />
            </div>
          </div>
        </fieldset>

        {/* Privacy Consent */}
        <div className="flex items-start gap-2.5">
          <input
            id="internship-consent"
            type="checkbox"
            name="consentAgreed"
            checked={formData.consentAgreed}
            onChange={handleChange}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
          />
          <label htmlFor="internship-consent" className="text-xs text-slate-600 cursor-pointer leading-relaxed">
            I agree to HackPro storing my details to process this application, as described in the privacy policy.
          </label>
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-md shadow-primary/20 transition disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Submitting application...' : 'Submit application'}</span>
          </button>
          <span className="text-xs text-slate-500">
            Fields marked * are required. We reply within 3 working days.
          </span>
        </div>
      </form>
    </div>
  );
}
