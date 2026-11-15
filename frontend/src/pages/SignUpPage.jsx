import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ArrowRight, ArrowLeft, Eye, EyeOff, ShieldCheck, Mail, RotateCw, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../components/atoms/Button';
import BrandLogo from '../components/atoms/BrandLogo';
import { sendOtp, registerWithOtp } from '../services/api';

export default function SignUpPage() {
  // Step 1: Form details, Step 2: OTP verification
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('male');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  // Countdown timer for resending OTP
  useEffect(() => {
    let interval = null;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Handle Step 1 Submit: Validate and dispatch OTP via Brevo
  const handleInitiateSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      await sendOtp(email, 'signup', fullName);
      setSuccessMessage(`A 6-digit verification code has been dispatched to ${email}`);
      setStep(2);
      setTimer(60);
    } catch (err) {
      setErrorMessage(err.message || 'Unable to dispatch verification code. Please verify your email.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP digit changes with auto-focus
  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 6).split('');
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        if (i < 6) newOtp[i] = d;
      });
      setOtp(newOtp);
      const nextInput = document.getElementById(`otp-input-${Math.min(digits.length, 5)}`);
      if (nextInput) nextInput.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value.replace(/\D/g, '');
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (timer > 0 || resending) return;
    setResending(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await sendOtp(email, 'signup', fullName);
      setSuccessMessage(`New code sent to ${email}`);
      setTimer(60);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to resend code');
    } finally {
      setResending(false);
    }
  };

  // Handle Step 2 Submit: Verify OTP and finalize account registration
  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setErrorMessage('Please enter all 6 digits of your verification code.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const response = await registerWithOtp({
        fullName,
        email,
        institution,
        password,
        gender,
        avatar: gender === 'female' ? '/f.png' : '/m.png',
        otp: otpCode,
      });

      if (response && response.data && response.data.user) {
        register(response.data.user);
      } else {
        register({
          name: fullName,
          email,
          institution,
          gender,
          avatar: gender === 'female' ? '/f.png' : '/m.png',
        });
      }

      navigate('/');
    } catch (err) {
      setErrorMessage(err.message || 'Invalid or expired verification code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="card-soft max-w-md w-full p-8 sm:p-10 bg-white shadow-xl rounded-2xl border border-slate-200">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-block mb-3">
            <BrandLogo subtitle={false} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">
            {step === 1 ? 'Create Host Account' : 'Verify Email Address'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {step === 1
              ? 'Deploy hackathon portals, check-in desks, and exams in minutes'
              : `Enter the 6-digit security code sent via Brevo to ${email}`}
          </p>
        </div>

        {/* Notifications */}
        {errorMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* STEP 1: Registration Form */}
        {step === 1 && (
          <form onSubmit={handleInitiateSignUp} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Prof. Anand Sundar / Aditi Rao"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-1">
                Official Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="organizer@university.edu"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-1">
                Institution / Tech Club / Organization *
              </label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. SRM University / Developer Student Club"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-1">
                Create Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-primary focus:outline-none pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Avatar Selection: Male (m.png) & Female (f.png) */}
            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-2">
                Select Your Host Avatar *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all text-left ${
                    gender === 'male'
                      ? 'border-primary bg-blue-50/70 shadow-sm ring-2 ring-primary/20'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <img
                    src="/m.png"
                    alt="Male Host Icon"
                    className="w-10 h-10 rounded-full object-cover border border-slate-300 shadow-xs shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Male Host</div>
                    <div className="text-[10px] text-slate-500 font-medium">m.png icon</div>
                  </div>
                  {gender === 'male' && (
                    <CheckCircle2 className="w-4 h-4 text-primary ml-auto shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all text-left ${
                    gender === 'female'
                      ? 'border-pink-500 bg-pink-50/70 shadow-sm ring-2 ring-pink-500/20'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <img
                    src="/f.png"
                    alt="Female Host Icon"
                    className="w-10 h-10 rounded-full object-cover border border-slate-300 shadow-xs shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Female Host</div>
                    <div className="text-[10px] text-slate-500 font-medium">f.png icon</div>
                  </div>
                  {gender === 'female' && (
                    <CheckCircle2 className="w-4 h-4 text-pink-500 ml-auto shrink-0" />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
                {loading ? (
                  <span>Sending Verification Code...</span>
                ) : (
                  <>
                    <span>Verify Email with OTP</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </div>
          </form>
        )}

        {/* STEP 2: OTP Verification Screen */}
        {step === 2 && (
          <form onSubmit={handleVerifyAndRegister} className="space-y-6">
            <div className="flex items-center justify-center p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs text-primary gap-2">
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">Code sent to <strong>{email}</strong></span>
            </div>

            <div>
              <label className="block text-xs text-slate-700 font-semibold mb-2 text-center">
                Enter 6-Digit Verification Code
              </label>
              <div className="flex justify-between gap-2 max-w-xs mx-auto">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-input-${idx}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-11 h-13 text-center text-xl font-bold font-mono rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                  />
                ))}
              </div>
            </div>

            {/* Resend & Timer */}
            <div className="flex items-center justify-between text-xs text-slate-500">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1 text-slate-500 hover:text-slate-800"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Change details</span>
              </button>

              <div>
                {timer > 0 ? (
                  <span className="text-slate-400 font-medium">Resend code in {timer}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resending}
                    className="text-primary font-bold hover:underline flex items-center gap-1"
                  >
                    <RotateCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
                    <span>Resend OTP Code</span>
                  </button>
                )}
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
                {loading ? (
                  <span>Verifying Code...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 mr-2" />
                    <span>Complete Host Registration</span>
                  </>
                )}
              </Button>
            </div>

            <div className="text-center">
              <p className="text-[11px] text-slate-400">
                Didn't receive the email? Please check your Spam / Promotions folder.
              </p>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
