import React, { useState } from 'react';
import { LogIn, UserPlus, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function HeroLaptopDisplay() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [previewNotice, setPreviewNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pure visual UI mockup only (does not authenticate or modify header state)
    setPreviewNotice(true);
    setTimeout(() => {
      setPreviewNotice(false);
    }, 3000);
  };

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[465px] mx-auto select-none">
      {/* Background Curved Accent Shape (matches uploaded reference image exactly) */}
      <div className="absolute -inset-3.5 sm:-inset-5 bg-[#2B5BFF] rounded-[48px] transform -rotate-3 pointer-events-none shadow-2xl shadow-blue-600/30" />

      {/* Laptop Outer Bezel Container */}
      <div className="relative z-10">
        {/* Laptop Display Screen Frame */}
        <div className="bg-[#0B132B] rounded-t-2xl p-2.5 sm:p-3 border-4 border-slate-800 shadow-2xl">
          {/* Top Bar with Camera and Window Buttons */}
          <div className="flex items-center justify-between px-2 py-1.5 mb-2 border-b border-slate-800/90">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </div>
            {/* Center Camera */}
            <div className="w-2 h-2 rounded-full bg-slate-700 mx-auto" />
            <div className="text-[11px] text-slate-400 font-medium tracking-wide">
              hackpro.cloud/portal
            </div>
          </div>

          {/* Screen Content Canvas (ALWAYS shows Sign In card, permanently static) */}
          <div className="bg-gradient-to-b from-[#2554F8] via-[#1A42DF] to-[#0B1B6D] rounded-xl p-5 sm:p-7 min-h-[380px] sm:min-h-[420px] flex items-center justify-center relative overflow-hidden shadow-inner">
            {/* Subtle Lighting Overlays */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#D3FE4F]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-44 h-44 bg-[#2B5BFF]/30 rounded-full blur-3xl pointer-events-none" />

            {/* Permanent Sign In Card (Pixel-matched to user image) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-[325px] shadow-2xl border border-white/80 relative z-10 transition-all duration-300">
              {/* Header Icon & Title */}
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2B5BFF] flex items-center justify-center shadow-md shadow-blue-600/25 shrink-0">
                  {isRegister ? (
                    <UserPlus className="w-5 h-5 text-[#D3FE4F]" strokeWidth={2.5} />
                  ) : (
                    <LogIn className="w-5 h-5 text-[#D3FE4F]" strokeWidth={2.5} />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">
                    {isRegister ? 'Register Account' : 'Sign In'}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase block mt-0.5">
                    HACKPRO OPS PORTAL
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {isRegister && (
                  <div>
                    <label className="block text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name..."
                      className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary focus:outline-none transition"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1.5">
                    {isRegister ? 'Email Address' : 'USERNAME / LOGIN ID'}
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username or email..."
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1.5">
                    PASSWORD
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary focus:outline-none pr-9 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-1.5 space-y-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl font-bold bg-[#2B5BFF] hover:bg-[#2049DE] text-white text-xs shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isRegister ? 'Create Account' : 'Sign In To Dashboard'}</span>
                    <ArrowRight className="w-4 h-4 text-[#D3FE4F]" strokeWidth={2.5} />
                  </button>
                  {previewNotice && (
                    <div className="text-[11px] text-center font-semibold text-primary bg-blue-50 border border-blue-100 rounded-lg py-1.5 px-2">
                      UI Preview Only — Live Ops Portal runs at{' '}
                      <a
                        href="https://app.hackpro.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        app.hackpro.in
                      </a>
                    </div>
                  )}
                </div>

                <div className="pt-2.5 text-center border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {isRegister ? 'Already registered?' : 'Need organizer access?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsRegister(!isRegister)}
                    className="text-primary font-bold hover:underline"
                  >
                    {isRegister ? 'Sign In' : 'Sign Up Free'}
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>

        {/* Laptop Bottom Aluminum Base & Hinge (matches reference image) */}
        <div className="relative -mt-0.5 h-3.5 sm:h-4 bg-[#CBD5E1] rounded-b-xl border-t border-slate-400/80 shadow-md">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-1 sm:h-1.5 bg-slate-400/90 rounded-b-md" />
        </div>
      </div>
    </div>
  );
}
