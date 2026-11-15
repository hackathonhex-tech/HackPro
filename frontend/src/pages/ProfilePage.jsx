import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Building, ShieldCheck, CheckCircle2, 
  RotateCw, Save, LogOut, ArrowLeft, Database, KeyRound, Award, Laptop, Clock
} from 'lucide-react';
import Button from '../components/atoms/Button';
import PageHeader from '../components/templates/PageHeader';
import { updateUserProfile } from '../services/api';

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name || '');
  const [institution, setInstitution] = useState(user?.institution || '');
  const [gender, setGender] = useState(user?.gender || (user?.avatar?.includes('f.png') ? 'female' : 'male'));
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const currentAvatar = gender === 'female' ? '/f.png' : '/m.png';

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);
    setErrorMsg('');

    try {
      const selectedAvatar = gender === 'female' ? '/f.png' : '/m.png';
      await updateUserProfile({
        email: user?.email,
        fullName,
        institution,
        gender,
        avatar: selectedAvatar,
      });

      updateUser({
        name: fullName,
        institution,
        gender,
        avatar: selectedAvatar,
      });

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Page Header */}
      <PageHeader
        badge="Host Credentials & Operations Profile"
        title={
          <>
            Organizer Account & <span className="text-primary font-extrabold">Control Center.</span>
          </>
        }
        subtitle="Manage your institutional identity, verified credentials, and active hackathon clusters."
      />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Avatar & Account Summary Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-soft rounded-3xl p-8 bg-white border border-slate-200/90 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
              
              {/* Avatar Showcase */}
              <div className="flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-primary to-secondary shadow-lg">
                    <img
                      src={currentAvatar}
                      alt="Host Avatar"
                      className="w-full h-full rounded-full object-cover bg-white"
                      onError={(e) => {
                        e.target.src = gender === 'female'
                          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
                          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80';
                      }}
                    />
                  </div>
                  <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mt-4 tracking-tight">
                  {fullName || user?.name || 'Lead Organizer'}
                </h3>
                <p className="text-xs font-semibold text-primary mt-1">
                  {user?.role || 'Event Host / Administrator'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {institution || user?.institution || 'Institution Not Specified'}
                </p>

                {/* Email Verification Badge */}
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified with Brevo OTP</span>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-3.5 text-xs">
                <div className="flex justify-between items-center text-slate-600">
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>Email Address:</span>
                  </span>
                  <span className="font-semibold text-slate-900 truncate max-w-[190px]">
                    {user?.email || 'organizer@university.edu'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-slate-400" />
                    <span>Institution:</span>
                  </span>
                  <span className="font-semibold text-slate-900">
                    {institution || 'SRM Tech'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary" />
                    <span>Database:</span>
                  </span>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    MongoDB Atlas
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out of Account</span>
                </button>
              </div>
            </div>

            {/* Platform Quotas Card */}
            <div className="card-soft rounded-3xl p-6 bg-slate-900 text-white border border-slate-800 shadow-xl">
              <div className="flex justify-between items-center text-xs text-slate-400 font-semibold mb-4">
                <span>ACTIVE OPERATIONAL CLUSTERS</span>
                <span className="text-secondary font-mono">0.65s SLA</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700">
                  <div className="text-xl font-bold text-secondary">3 Events</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Active Portals</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700">
                  <div className="text-xl font-bold text-white">1,500+</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">QR Scans Checked In</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Edit Profile & Avatar Selection Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="card-soft rounded-3xl p-8 bg-white border border-slate-200/90 shadow-xl">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="text-xl font-bold text-slate-900">Edit Profile & Credentials</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Update your display name, institution affiliation, and choose your preferred host icon.
                </p>
              </div>

              {savedSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-bold">Profile Updated Successfully!</div>
                    <div>Changes synchronized with MongoDB Atlas and active session.</div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-6">
                
                {/* Avatar Icon Picker: Male (m.png) vs Female (f.png) */}
                <div>
                  <label className="block text-xs text-slate-700 font-bold uppercase tracking-wider mb-2.5">
                    Choose Your Host Avatar Icon (m.png / f.png)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Male Option */}
                    <button
                      type="button"
                      onClick={() => setGender('male')}
                      className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all text-left ${
                        gender === 'male'
                          ? 'border-primary bg-blue-50/80 shadow-md ring-2 ring-primary/20'
                          : 'border-slate-200 bg-slate-50/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-full p-0.5 bg-primary/20 shrink-0">
                        <img
                          src="/m.png"
                          alt="Male Avatar"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-slate-900">Male Host</div>
                        <div className="text-xs text-slate-500 font-medium mt-0.5">Uses /m.png asset</div>
                      </div>
                      {gender === 'male' && (
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      )}
                    </button>

                    {/* Female Option */}
                    <button
                      type="button"
                      onClick={() => setGender('female')}
                      className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all text-left ${
                        gender === 'female'
                          ? 'border-pink-500 bg-pink-50/80 shadow-md ring-2 ring-pink-500/20'
                          : 'border-slate-200 bg-slate-50/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-full p-0.5 bg-pink-500/20 shrink-0">
                        <img
                          src="/f.png"
                          alt="Female Avatar"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-slate-900">Female Host</div>
                        <div className="text-xs text-slate-500 font-medium mt-0.5">Uses /f.png asset</div>
                      </div>
                      {gender === 'female' && (
                        <CheckCircle2 className="w-5 h-5 text-pink-500 shrink-0" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs text-slate-700 font-bold uppercase tracking-wider mb-1.5">
                    Organizer Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Saravanan Prasath"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none transition"
                  />
                </div>

                {/* Institution */}
                <div>
                  <label className="block text-xs text-slate-700 font-bold uppercase tracking-wider mb-1.5">
                    Institution or Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. SRM Institute of Science & Technology"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none transition"
                  />
                </div>

                {/* Registered Email (Disabled) */}
                <div>
                  <label className="block text-xs text-slate-700 font-bold uppercase tracking-wider mb-1.5">
                    Verified Email Address (Locked)
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || 'saravanan.prasath0713@gmail.com'}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-sm cursor-not-allowed"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Email address was authenticated via Brevo one-time verification.
                  </p>
                </div>

                {/* Save Button */}
                <div className="pt-3 flex gap-3">
                  <Button type="submit" variant="primary" size="lg" disabled={saving}>
                    {saving ? (
                      <span className="flex items-center gap-2">
                        <RotateCw className="w-4 h-4 animate-spin" />
                        Saving Changes...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Profile Changes
                      </span>
                    )}
                  </Button>

                  <Link to="/">
                    <Button variant="secondary" size="lg">
                      <ArrowLeft className="w-4 h-4 mr-1.5" />
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
