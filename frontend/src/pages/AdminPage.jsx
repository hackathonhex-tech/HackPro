import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import * as XLSX from 'xlsx';
import {
  Users,
  GraduationCap,
  UserCheck,
  Award,
  Search,
  RefreshCw,
  Download,
  FileSpreadsheet,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Eye,
  Trash2,
  X,
  Building2,
  Github,
  Linkedin,
  Code2,
  Lock,
  EyeOff,
  LogOut,
  AlertCircle,
} from 'lucide-react';
import {
  getAdminSession,
  clearAdminSession,
  loginAdmin,
  getInternshipApplications,
  getInternshipApplicationDetail,
  updateInternshipApplicationStatus,
  deleteInternshipApplication,
} from '../services/api';

const STATUS_META = {
  submitted: {
    label: 'Submitted',
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  shortlisted: {
    label: 'Shortlisted',
    badge: 'bg-blue-50 text-primary border-blue-200',
  },
  challenge_sent: {
    label: 'Challenge Sent',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  interviewing: {
    label: 'Interviewing',
    badge: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  selected: {
    label: 'Selected',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

export default function AdminPage() {
  const [adminSession, setAdminSession] = useState(() => getAdminSession());
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loadingResume, setLoadingResume] = useState(false);

  const loadApplications = async () => {
    if (!getAdminSession()) return;
    setLoading(true);
    try {
      const res = await getInternshipApplications();
      setApplications(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      setAdminSession(null);
      setAuthError(err.message || 'Session expired. Please sign in again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adminSession) {
      loadApplications();
    }
  }, [adminSession]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const session = await loginAdmin(loginEmail, loginPassword);
      setAdminSession(session);
      setLoginPassword('');
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = () => {
    clearAdminSession();
    setAdminSession(null);
    setApplications([]);
    setSelectedStudent(null);
  };

  const uniqueTracks = useMemo(() => {
    const set = new Set(applications.map((a) => a.preferredTrack).filter(Boolean));
    return Array.from(set);
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((item) => {
      if (typeFilter !== 'all' && item.applicationType !== typeFilter) return false;
      if (trackFilter !== 'all' && item.preferredTrack !== trackFilter) return false;
      if (statusFilter !== 'all' && (item.status || 'submitted') !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        item.fullName,
        item.email,
        item.mobile,
        item.college,
        item.branch,
        item.preferredTrack,
        item.keySkills,
        item.hackproId,
        item.cityState,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [applications, searchQuery, typeFilter, trackFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = applications.length;
    const students = applications.filter((a) => a.applicationType !== 'nomination').length;
    const nominations = applications.filter((a) => a.applicationType === 'nomination').length;
    const advanced = applications.filter((a) =>
      ['shortlisted', 'challenge_sent', 'interviewing', 'selected'].includes(a.status)
    ).length;
    return { total, students, nominations, advanced };
  }, [applications]);

  const handleStatusChange = async (id, newStatus) => {
    setApplications((prev) =>
      prev.map((item) => (String(item._id) === String(id) ? { ...item, status: newStatus } : item))
    );
    if (selectedStudent && String(selectedStudent._id) === String(id)) {
      setSelectedStudent((prev) => ({ ...prev, status: newStatus }));
    }
    await updateInternshipApplicationStatus(id, newStatus);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this enrolled student record from the admin dashboard?')) return;
    await deleteInternshipApplication(id);
    setApplications((prev) => prev.filter((item) => String(item._id) !== String(id)));
    if (selectedStudent && String(selectedStudent._id) === String(id)) {
      setSelectedStudent(null);
    }
  };

  const handleDownloadResume = async (student) => {
    setLoadingResume(true);
    try {
      const detail = await getInternshipApplicationDetail(student._id);
      const base64 = detail?.resumeBase64 || student.resumeBase64;
      if (!base64) {
        alert('Resume PDF content is not attached for this record.');
        return;
      }
      const link = document.createElement('a');
      link.href = base64;
      link.download = detail?.resumeFileName || student.resumeFileName || 'resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setLoadingResume(false);
    }
  };

  const buildExportRows = () => {
    const headers = [
      'Reference ID',
      'Type',
      'Student Name',
      'Email',
      'Mobile',
      'City/State',
      'College/University',
      'Degree',
      'Branch',
      'Current Year',
      'Graduation Year',
      'CGPA',
      'Preferred Track',
      'Second Choice',
      'Duration',
      'Earliest Start Date',
      'Work Mode',
      'Preferred Location',
      'Key Skills',
      'GitHub',
      'LinkedIn',
      'HackPro ID',
      'Resume File',
      'Motivation',
      'Nominator Name',
      'Nominator Email',
      'Status',
      'Submitted At',
    ];

    const rows = filteredApplications.map((a) => [
      a._id,
      a.applicationType,
      a.fullName,
      a.email,
      a.mobile,
      a.cityState,
      a.college,
      a.degree,
      a.branch,
      a.currentYear,
      a.graduationYear,
      a.cgpa,
      a.preferredTrack,
      a.secondChoice,
      a.duration,
      a.earliestStartDate,
      a.workMode,
      a.preferredLocation,
      a.keySkills,
      a.githubUrl,
      a.linkedinUrl,
      a.hackproId,
      a.resumeFileName,
      a.motivation,
      a.nominatorName,
      a.nominatorEmail,
      a.status || 'submitted',
      a.createdAt ? new Date(a.createdAt).toLocaleString() : '',
    ]);

    return { headers, rows };
  };

  const handleExportExcel = () => {
    if (!filteredApplications.length) return;
    const { headers, rows } = buildExportRows();
    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
    worksheet['!cols'] = headers.map((h, colIdx) => {
      const maxLen = Math.max(
        h.length,
        ...rows.map((r) => String(r[colIdx] ?? '').slice(0, 50).length)
      );
      return { wch: Math.min(Math.max(maxLen + 3, 12), 45) };
    });

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Enrolled Students');
    XLSX.writeFile(
      workbook,
      `hackpro_enrolled_students_${new Date().toISOString().slice(0, 10)}.xlsx`
    );
  };

  const handleExportCsv = () => {
    if (!filteredApplications.length) return;
    const { headers, rows } = buildExportRows();
    const escapeCell = (val) => {
      const s = String(val ?? '').replace(/"/g, '""');
      return `"${s}"`;
    };

    const csvContent = [
      headers.map(escapeCell).join(','),
      ...rows.map((r) => r.map(escapeCell).join(',')),
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hackpro_enrolled_students_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!adminSession) {
    return (
      <div className="min-h-[82vh] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg max-w-md w-full p-8 sm:p-10">
          <div className="w-16 h-16 rounded-2xl bg-blue-50/70 border border-blue-200/80 flex items-center justify-center mx-auto mb-5 p-2.5 shadow-xs">
            <img
              src="/logo.png"
              alt="HACKPRO Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-center mb-7">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              Authorized Access Only
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              HackPro Admin Console
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Sign in with your administrator email and password to view enrolled student details and export records.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Enter authorized admin email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-md shadow-primary/20 transition disabled:opacity-60 cursor-pointer mt-2"
            >
              {authLoading ? 'Verifying Credentials...' : 'Sign In to Admin Console'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Top Admin Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
              Authorized Admin Session • {adminSession.email}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2.5 tracking-tight">
              Enrolled Student &amp; Internship Directory
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Review all submitted candidate internship requests, faculty nominations, resumes, and proof-of-work records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadApplications}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition shadow-xs cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleExportExcel}
              disabled={!filteredApplications.length}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={!filteredApplications.length}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-900 transition shadow-xs disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>

            <Link
              to="/internships"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition shadow-md shadow-primary/20"
            >
              <span>Open Internships Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Total Enrolled</span>
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.total}</div>
            <div className="text-[11px] text-slate-500 mt-1">All submitted applications</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Direct Candidates</span>
              <GraduationCap className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.students}</div>
            <div className="text-[11px] text-slate-500 mt-1">Student self-applications</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>College Nominations</span>
              <UserCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.nominations}</div>
            <div className="text-[11px] text-slate-500 mt-1">Educator &amp; TPO submissions</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Shortlisted / Active</span>
              <Award className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.advanced}</div>
            <div className="text-[11px] text-slate-500 mt-1">Challenge, interview &amp; selected</div>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student name, email, college, skills, or ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-primary"
            >
              <option value="all">All Types</option>
              <option value="student">Student Requests</option>
              <option value="nomination">Nominations</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-primary"
            >
              <option value="all">All Tracks</option>
              {uniqueTracks.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-primary"
            >
              <option value="all">All Statuses</option>
              {Object.entries(STATUS_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Enrolled Student Records Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          {loading ? (
            <div className="p-16 text-center text-sm text-slate-500">
              Loading enrolled student records...
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Enrolled Students Yet</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                {applications.length === 0
                  ? 'Submit an internship application or college nomination from the Internships page to see student details appear here live.'
                  : 'No student records match your active search or filter criteria.'}
              </p>
              <Link
                to="/internships"
                className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
              >
                <span>Go to Internships Form</span>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/90 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-5">Student &amp; Contact</th>
                    <th className="py-3.5 px-4">Academic Profile</th>
                    <th className="py-3.5 px-4">Track &amp; Preferences</th>
                    <th className="py-3.5 px-4">Skills &amp; Links</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredApplications.map((student) => {
                    const st = student.status || 'submitted';
                    const meta = STATUS_META[st] || STATUS_META.submitted;
                    const isNom = student.applicationType === 'nomination';

                    return (
                      <tr key={student._id} className="hover:bg-slate-50/80 transition">
                        {/* Student & Contact */}
                        <td className="py-4 px-5 align-top">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-bold text-slate-900">
                              {student.fullName}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                isNom
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-blue-50 text-primary border-blue-200'
                              }`}
                            >
                              {isNom ? 'Nominated' : 'Student'}
                            </span>
                          </div>
                          <div className="text-slate-600 mt-1 flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span>{student.email}</span>
                          </div>
                          <div className="text-slate-500 mt-0.5 flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{student.mobile}</span>
                          </div>
                          {student.cityState && (
                            <div className="text-slate-400 mt-0.5 flex items-center gap-1.5">
                              <MapPin className="w-3 h-3" />
                              <span>{student.cityState}</span>
                            </div>
                          )}
                        </td>

                        {/* Academic Profile */}
                        <td className="py-4 px-4 align-top">
                          <div className="font-semibold text-slate-800">{student.college}</div>
                          <div className="text-slate-600 mt-0.5">
                            {student.degree} • {student.branch}
                          </div>
                          <div className="text-slate-500 mt-0.5">
                            {student.currentYear} • Batch {student.graduationYear}
                            {student.cgpa ? ` • CGPA ${student.cgpa}` : ''}
                          </div>
                          {isNom && student.nominatorName && (
                            <div className="text-[11px] text-emerald-700 font-medium mt-1">
                              By: {student.nominatorName} ({student.nominatorDesignation || 'Faculty'})
                            </div>
                          )}
                        </td>

                        {/* Track & Preferences */}
                        <td className="py-4 px-4 align-top">
                          <div className="font-bold text-primary">{student.preferredTrack}</div>
                          {student.secondChoice && student.secondChoice !== 'No preference' && (
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              2nd: {student.secondChoice}
                            </div>
                          )}
                          <div className="text-slate-600 mt-1">
                            {student.duration} • {student.workMode}
                            {student.preferredLocation ? ` (${student.preferredLocation})` : ''}
                          </div>
                          <div className="text-slate-400 mt-0.5 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>Start: {student.earliestStartDate}</span>
                          </div>
                        </td>

                        {/* Skills & Proof */}
                        <td className="py-4 px-4 align-top max-w-[230px]">
                          <div className="text-slate-700 font-medium line-clamp-2">
                            {student.keySkills}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            {student.githubUrl && (
                              <a
                                href={student.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 hover:text-primary bg-slate-100 px-2 py-0.5 rounded-md"
                              >
                                <Github className="w-3 h-3" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {student.linkedinUrl && (
                              <a
                                href={student.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline bg-blue-50 px-2 py-0.5 rounded-md"
                              >
                                <Linkedin className="w-3 h-3" />
                                <span>LinkedIn</span>
                              </a>
                            )}
                            {student.resumeFileName && (
                              <button
                                type="button"
                                onClick={() => handleDownloadResume(student)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md hover:bg-emerald-100 cursor-pointer"
                              >
                                <FileText className="w-3 h-3" />
                                <span>PDF</span>
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Status Selector */}
                        <td className="py-4 px-4 align-top">
                          <select
                            value={st}
                            onChange={(e) => handleStatusChange(student._id, e.target.value)}
                            className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${meta.badge}`}
                          >
                            {Object.entries(STATUS_META).map(([key, m]) => (
                              <option key={key} value={key} className="bg-white text-slate-900">
                                {m.label}
                              </option>
                            ))}
                          </select>
                          <div className="text-[10px] text-slate-400 mt-1.5">
                            {student.createdAt
                              ? new Date(student.createdAt).toLocaleDateString()
                              : 'Just now'}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-5 align-top text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedStudent(student)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-primary transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Details</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(student._id)}
                              title="Delete application"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Full Student Detail Modal Drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 z-[120] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              type="button"
              onClick={() => setSelectedStudent(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                ID: {selectedStudent._id}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-primary border border-blue-200">
                {selectedStudent.applicationType === 'nomination'
                  ? 'Educator Nomination'
                  : 'Direct Student Application'}
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              {selectedStudent.fullName}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {selectedStudent.college} • {selectedStudent.degree} ({selectedStudent.branch})
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                  Contact &amp; Education
                </div>
                <div>
                  <span className="text-slate-500">Email:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.email}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Mobile:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.mobile}</strong>
                </div>
                <div>
                  <span className="text-slate-500">City / State:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.cityState || '—'}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Academic Year:</span>{' '}
                  <strong className="text-slate-900">
                    {selectedStudent.currentYear} (Class of {selectedStudent.graduationYear})
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">CGPA / %:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.cgpa || '—'}</strong>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                  Internship Preferences
                </div>
                <div>
                  <span className="text-slate-500">Preferred Track:</span>{' '}
                  <strong className="text-primary">{selectedStudent.preferredTrack}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Second Choice:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.secondChoice || 'No preference'}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Duration:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.duration}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Earliest Start Date:</span>{' '}
                  <strong className="text-slate-900">{selectedStudent.earliestStartDate}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Work Mode:</span>{' '}
                  <strong className="text-slate-900">
                    {selectedStudent.workMode}
                    {selectedStudent.preferredLocation ? ` (${selectedStudent.preferredLocation})` : ''}
                  </strong>
                </div>
              </div>
            </div>

            {selectedStudent.applicationType === 'nomination' && selectedStudent.nominatorName && (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs flex flex-wrap items-center gap-4">
                <Building2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <div className="font-bold text-emerald-900">
                    Nominated by {selectedStudent.nominatorName} ({selectedStudent.nominatorDesignation || 'Faculty'})
                  </div>
                  <div className="text-emerald-700">{selectedStudent.nominatorEmail}</div>
                </div>
              </div>
            )}

            <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2.5">
              <div className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                Skills &amp; Statement of Purpose
              </div>
              <div className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="font-semibold text-slate-800">{selectedStudent.keySkills}</span>
              </div>
              <p className="text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
                {selectedStudent.motivation}
              </p>
            </div>

            {/* Proof of Work Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                {selectedStudent.githubUrl && (
                  <a
                    href={selectedStudent.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {selectedStudent.linkedinUrl && (
                  <a
                    href={selectedStudent.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-semibold text-primary"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {selectedStudent.resumeFileName && (
                  <button
                    type="button"
                    disabled={loadingResume}
                    onClick={() => handleDownloadResume(selectedStudent)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{loadingResume ? 'Fetching...' : `Download Resume (${selectedStudent.resumeFileName})`}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Stage:</span>
                <select
                  value={selectedStudent.status || 'submitted'}
                  onChange={(e) => handleStatusChange(selectedStudent._id, e.target.value)}
                  className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:border-primary"
                >
                  {Object.entries(STATUS_META).map(([key, m]) => (
                    <option key={key} value={key}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
