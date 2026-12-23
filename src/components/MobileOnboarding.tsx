import React, { useState, useEffect } from 'react';
import { UserRole, SportType } from '../types';
import { 
  User, 
  Users, 
  Shield, 
  Landmark, 
  Trophy, 
  Mail, 
  Phone, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  RefreshCw, 
  Lock, 
  MapPin, 
  ChevronRight,
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import One8Logo from './One8Logo';

interface OnboardingProps {
  onComplete: (role: UserRole, userDetails?: { name: string; city: string; sport: SportType; email?: string }) => void;
}

type AuthStep = 'login' | 'phone-otp' | 'email-form' | 'role-select' | 'profile-setup';
type AuthMode = 'signin' | 'signup';

export default function MobileOnboarding({ onComplete }: OnboardingProps) {
  // Navigation & Flow State
  const [authStep, setAuthStep] = useState<AuthStep>('login');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');

  // Loading & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Phone OTP States
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Email Auth States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullNameInput, setFullNameInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Post-Login Role Selection (Multi-Role Support)
  const [selectedRoles, setSelectedRoles] = useState<UserRole[]>(['Athlete']);

  // Minimal Profile Info States (Clean initial state, no fake defaults)
  const [profileName, setProfileName] = useState('');
  const [profileCity, setProfileCity] = useState('Mumbai');
  const [primarySport, setPrimarySport] = useState<SportType>('Cricket');

  // Available sports for quick selection
  const sportsList: SportType[] = ['Cricket', 'Football', 'Badminton', 'Basketball', 'Volleyball', 'Tennis' as SportType, 'Hockey'];

  // Timer countdown for OTP resend
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  // Handle Google Auth Click
  const handleGoogleAuth = () => {
    setErrorMsg(null);
    setIsLoading(true);
    setLoadingText('Connecting to Google...');

    setTimeout(() => {
      setIsLoading(false);
      // Proceed directly to Post-Login Onboarding
      setAuthStep('role-select');
    }, 1000);
  };

  // Send Phone OTP
  const handleSendPhoneOTP = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);

    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsLoading(true);
    setLoadingText('Sending OTP via SMS...');

    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      setResendTimer(30);
      setCanResend(false);
      // Pre-fill demo OTP code for convenient testing
      setOtpDigits(['1', '2', '3', '4']);
    }, 1000);
  };

  // Verify Phone OTP
  const handleVerifyOTP = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);

    const enteredOtp = otpDigits.join('');
    if (enteredOtp.length < 4) {
      setErrorMsg('Please enter the 4-digit code sent to your phone.');
      return;
    }

    setIsLoading(true);
    setLoadingText('Verifying security code...');

    setTimeout(() => {
      setIsLoading(false);
      setProfileName(fullNameInput || 'Sports Enthusiast');
      setAuthStep('role-select');
    }, 1000);
  };

  // Resend OTP
  const handleResendOTP = () => {
    if (!canResend) return;
    setResendTimer(30);
    setCanResend(false);
    setErrorMsg(null);
    setIsLoading(true);
    setLoadingText('Resending new OTP...');

    setTimeout(() => {
      setIsLoading(false);
      setOtpDigits(['1', '2', '3', '4']);
    }, 800);
  };

  // Email Form Submit (Sign In / Sign Up)
  const handleEmailAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (authMode === 'signup' && !fullNameInput.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    setIsLoading(true);
    setLoadingText(authMode === 'signin' ? 'Signing in...' : 'Creating account...');

    setTimeout(() => {
      setIsLoading(false);
      if (fullNameInput) setProfileName(fullNameInput);
      setAuthStep('role-select');
    }, 1000);
  };

  // Toggle Role Selection (Multi-role support)
  const handleToggleRole = (role: UserRole) => {
    setSelectedRoles((prev) => {
      if (prev.includes(role)) {
        // Keep at least one selected, or allow removing if another exists
        if (prev.length === 1) return prev;
        return prev.filter((r) => r !== role);
      } else {
        return [...prev, role];
      }
    });
  };

  // Final Completion Handler
  const handleFinalSubmit = () => {
    const primaryRole = selectedRoles[0] || 'Athlete';
    onComplete(primaryRole, {
      name: profileName.trim() || 'New User',
      city: profileCity.trim() || 'Mumbai',
      sport: primarySport,
      email: email.trim() || undefined
    });
  };

  // Available roles config for Post-Login Onboarding with Quick Action Colors (1st to 5th)
  const rolesConfig: {
    role: UserRole;
    label: string;
    desc: string;
    icon: React.ReactNode;
    bgGradient: string;
    border: string;
    activeBorder: string;
    shadow: string;
    activeShadow: string;
    ring: string;
    checkBg: string;
  }[] = [
    {
      role: 'Athlete',
      label: 'Athlete / Player',
      desc: 'Log matches, track statistics, get scouted & join tournaments',
      icon: <Activity className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622]',
      border: 'border-emerald-500/40 hover:border-emerald-300',
      activeBorder: 'border-emerald-400',
      shadow: 'shadow-[0_6px_20px_rgba(16,185,129,0.25)]',
      activeShadow: 'shadow-[0_10px_28px_rgba(16,185,129,0.50)]',
      ring: 'ring-emerald-400',
      checkBg: 'bg-emerald-500 border-emerald-300 text-white'
    },
    {
      role: 'Parent',
      label: 'Parent',
      desc: 'Manage young athlete schedules, track academy progress & fees',
      icon: <Users className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
      border: 'border-purple-500/40 hover:border-purple-300',
      activeBorder: 'border-purple-400',
      shadow: 'shadow-[0_6px_20px_rgba(168,85,247,0.25)]',
      activeShadow: 'shadow-[0_10px_28px_rgba(168,85,247,0.50)]',
      ring: 'ring-purple-400',
      checkBg: 'bg-purple-600 border-purple-300 text-white'
    },
    {
      role: 'Coach',
      label: 'Coach',
      desc: 'Train talent, schedule squad matches & manage team rosters',
      icon: <Shield className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#EA580C] via-[#D97706] to-[#7C2D12]',
      border: 'border-amber-400/50 hover:border-amber-300',
      activeBorder: 'border-amber-300',
      shadow: 'shadow-[0_6px_20px_rgba(245,158,11,0.30)]',
      activeShadow: 'shadow-[0_10px_28px_rgba(245,158,11,0.55)]',
      ring: 'ring-amber-400',
      checkBg: 'bg-amber-500 border-amber-200 text-slate-950'
    },
    {
      role: 'Ground Owner',
      label: 'Ground Owner',
      desc: 'List your sports turfs, manage slots & accept online bookings',
      icon: <Landmark className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#155E75]',
      border: 'border-cyan-400/40 hover:border-cyan-300',
      activeBorder: 'border-cyan-300',
      shadow: 'shadow-[0_6px_20px_rgba(6,182,212,0.25)]',
      activeShadow: 'shadow-[0_10px_28px_rgba(6,182,212,0.50)]',
      ring: 'ring-cyan-400',
      checkBg: 'bg-cyan-500 border-cyan-200 text-slate-950'
    },
    {
      role: 'Organizer',
      label: 'Tournament Organizer',
      desc: 'Host local leagues, track leaderboards & publish live scores',
      icon: <Trophy className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A]',
      border: 'border-blue-400/40 hover:border-blue-300',
      activeBorder: 'border-blue-300',
      shadow: 'shadow-[0_6px_20px_rgba(37,99,235,0.25)]',
      activeShadow: 'shadow-[0_10px_28px_rgba(37,99,235,0.50)]',
      ring: 'ring-blue-400',
      checkBg: 'bg-blue-600 border-blue-300 text-white'
    }
  ];

  // 7 Sports with Quick Action Button Styling & Dynamic Color Transitions
  const sportsConfig: {
    sport: SportType;
    label: string;
    icon: string;
    bgGradient: string;
    border: string;
    activeBorder: string;
    ring: string;
    shadow: string;
    activeShadow: string;
    unselectedBg: string;
    btnGradient: string;
    badgeStyle: string;
    iconColor: string;
  }[] = [
    {
      sport: 'Cricket',
      label: 'Cricket',
      icon: '🏏',
      bgGradient: 'bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A]',
      border: 'border-blue-400/40 hover:border-blue-300',
      activeBorder: 'border-blue-400',
      ring: 'ring-blue-400',
      shadow: 'shadow-[0_4px_16px_rgba(37,99,235,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(37,99,235,0.45)]',
      unselectedBg: 'bg-[#0E172A]/90 border-blue-500/30 text-blue-200/90 hover:text-white hover:border-blue-400/60',
      btnGradient: 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 shadow-blue-500/30 hover:brightness-105',
      badgeStyle: 'text-blue-300 bg-blue-500/15 border-blue-400/30',
      iconColor: 'text-blue-400'
    },
    {
      sport: 'Football',
      label: 'Football',
      icon: '⚽',
      bgGradient: 'bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622]',
      border: 'border-emerald-500/40 hover:border-emerald-300',
      activeBorder: 'border-emerald-400',
      ring: 'ring-emerald-400',
      shadow: 'shadow-[0_4px_16px_rgba(16,185,129,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(16,185,129,0.45)]',
      unselectedBg: 'bg-[#071D14]/90 border-emerald-500/30 text-emerald-200/90 hover:text-white hover:border-emerald-400/60',
      btnGradient: 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 shadow-emerald-500/30 hover:brightness-105',
      badgeStyle: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
      iconColor: 'text-emerald-400'
    },
    {
      sport: 'Badminton',
      label: 'Badminton',
      icon: '🏸',
      bgGradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
      border: 'border-purple-500/40 hover:border-purple-300',
      activeBorder: 'border-purple-400',
      ring: 'ring-purple-400',
      shadow: 'shadow-[0_4px_16px_rgba(168,85,247,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(168,85,247,0.45)]',
      unselectedBg: 'bg-[#19092B]/90 border-purple-500/30 text-purple-200/90 hover:text-white hover:border-purple-400/60',
      btnGradient: 'bg-gradient-to-r from-purple-600 via-fuchsia-700 to-purple-800 shadow-purple-500/30 hover:brightness-105',
      badgeStyle: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
      iconColor: 'text-purple-400'
    },
    {
      sport: 'Basketball',
      label: 'Basketball',
      icon: '🏀',
      bgGradient: 'bg-gradient-to-br from-[#EA580C] via-[#D97706] to-[#7C2D12]',
      border: 'border-amber-400/50 hover:border-amber-300',
      activeBorder: 'border-amber-300',
      ring: 'ring-amber-400',
      shadow: 'shadow-[0_4px_16px_rgba(245,158,11,0.25)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(245,158,11,0.50)]',
      unselectedBg: 'bg-[#220F05]/90 border-amber-500/30 text-amber-200/90 hover:text-white hover:border-amber-400/60',
      btnGradient: 'bg-gradient-to-r from-amber-500 via-orange-600 to-amber-600 shadow-amber-500/30 hover:brightness-105',
      badgeStyle: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
      iconColor: 'text-amber-400'
    },
    {
      sport: 'Volleyball',
      label: 'Volleyball',
      icon: '🏐',
      bgGradient: 'bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#155E75]',
      border: 'border-cyan-400/40 hover:border-cyan-300',
      activeBorder: 'border-cyan-300',
      ring: 'ring-cyan-400',
      shadow: 'shadow-[0_4px_16px_rgba(6,182,212,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(6,182,212,0.45)]',
      unselectedBg: 'bg-[#061824]/90 border-cyan-500/30 text-cyan-200/90 hover:text-white hover:border-cyan-400/60',
      btnGradient: 'bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 shadow-cyan-500/30 hover:brightness-105',
      badgeStyle: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
      iconColor: 'text-cyan-400'
    },
    {
      sport: 'Tennis',
      label: 'Tennis',
      icon: '🎾',
      bgGradient: 'bg-gradient-to-br from-[#BE185D] via-[#DB2777] to-[#70072B]',
      border: 'border-pink-400/40 hover:border-pink-300',
      activeBorder: 'border-pink-300',
      ring: 'ring-pink-400',
      shadow: 'shadow-[0_4px_16px_rgba(236,72,153,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(236,72,153,0.45)]',
      unselectedBg: 'bg-[#220715]/90 border-pink-500/30 text-pink-200/90 hover:text-white hover:border-pink-400/60',
      btnGradient: 'bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 shadow-pink-500/30 hover:brightness-105',
      badgeStyle: 'text-pink-300 bg-pink-500/15 border-pink-400/30',
      iconColor: 'text-pink-400'
    },
    {
      sport: 'Hockey',
      label: 'Hockey',
      icon: '🏑',
      bgGradient: 'bg-gradient-to-br from-[#991B1B] via-[#DC2626] to-[#7F1D1D]',
      border: 'border-red-500/40 hover:border-red-300',
      activeBorder: 'border-red-400',
      ring: 'ring-red-400',
      shadow: 'shadow-[0_4px_16px_rgba(239,68,68,0.20)]',
      activeShadow: 'shadow-[0_8px_24px_rgba(239,68,68,0.45)]',
      unselectedBg: 'bg-[#240808]/90 border-red-500/30 text-red-200/90 hover:text-white hover:border-red-400/60',
      btnGradient: 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 shadow-red-500/30 hover:brightness-105',
      badgeStyle: 'text-red-300 bg-red-500/15 border-red-400/30',
      iconColor: 'text-red-400'
    }
  ];

  const activeSportTheme = sportsConfig.find((s) => s.sport === primarySport) || sportsConfig[0];

  return (
    <div className="flex flex-col h-full bg-brand-bg text-white overflow-y-auto px-5 py-6 pb-16 select-none max-w-md mx-auto w-full relative">
      
      {/* GLOBAL LOADING OVERLAY */}
      {isLoading && (
        <div className="absolute inset-0 bg-brand-bg/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
          <div className="w-12 h-12 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(37,99,235,0.4)]"></div>
          <h3 className="text-base font-bold text-white font-display">{loadingText || 'Processing...'}</h3>
          <p className="text-xs text-text-muted mt-1">Please wait a moment</p>
        </div>
      )}

      {/* BRAND HEADER (DISPLAYED ON LOGIN SCREEN & AUTH FLOWS) */}
      <div className="flex flex-col items-center justify-center text-center pt-2 pb-4">
        <div className="mb-3">
          <One8Logo size="lg" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-brand-primary animate-pulse" />
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">Grassroots Sports Ecosystem</span>
        </div>
        <p className="text-xs font-bold text-text-muted tracking-wider uppercase">
          Compete. Grow. Discover.
        </p>
      </div>

      {/* ERROR MESSAGE BANNER */}
      {errorMsg && (
        <div className="mb-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-400 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
          <div className="flex-1">
            <p className="font-semibold">{errorMsg}</p>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-400/60 hover:text-red-400 font-bold text-xs">
            ✕
          </button>
        </div>
      )}

      {/* STEP 1: MAIN LOGIN SCREEN */}
      {authStep === 'login' && (
        <div className="flex-1 flex flex-col justify-between animate-fadeIn">
          
          <div className="space-y-4 my-auto py-2">
            
            {/* AUTHENTICATION OPTIONS */}
            <div className="space-y-3 pt-2">
              
              {/* 1. CONTINUE WITH GOOGLE */}
              <button
                id="btn-auth-google"
                onClick={handleGoogleAuth}
                className="w-full h-12 flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-slate-900 font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-[0.98]"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22-.19-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>

              {/* 2. CONTINUE WITH PHONE NUMBER (OTP) */}
              <button
                id="btn-auth-phone"
                onClick={() => { setErrorMsg(null); setAuthStep('phone-otp'); }}
                className="w-full h-12 flex items-center justify-center gap-2.5 bg-brand-card hover:bg-brand-card/80 border border-brand-border hover:border-brand-primary/50 text-white font-semibold text-sm rounded-2xl transition-all active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-brand-primary" />
                Continue with Phone Number
              </button>

              {/* 3. SIGN IN WITH EMAIL */}
              <button
                id="btn-auth-email"
                onClick={() => { setErrorMsg(null); setAuthStep('email-form'); }}
                className="w-full h-12 flex items-center justify-center gap-2.5 bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-[0_4px_16px_rgba(37,99,235,0.35)] transition-all active:scale-[0.98]"
              >
                <Mail className="w-4 h-4" />
                Sign in with Email
              </button>

            </div>
          </div>

          <div className="text-center py-4 text-[11px] text-text-muted">
            <p>By continuing, you agree to One8Sports Terms & Privacy Policy</p>
          </div>

        </div>
      )}

      {/* STEP 2: PHONE OTP AUTHENTICATION */}
      {authStep === 'phone-otp' && (
        <div className="flex-1 flex flex-col justify-between animate-fadeIn">
          <div>
            <button
              onClick={() => { setErrorMsg(null); setAuthStep('login'); setOtpSent(false); }}
              className="flex items-center gap-1.5 text-xs text-brand-primary font-bold mb-4 hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Options
            </button>

            <h2 className="text-xl font-black font-display text-white mb-1">
              {!otpSent ? 'Phone Verification' : 'Enter Verification Code'}
            </h2>
            <p className="text-xs text-text-muted mb-6">
              {!otpSent
                ? 'We will send you a 4-digit security code via SMS'
                : `Enter the code sent to ${countryCode} ${phoneNumber}`}
            </p>

            {!otpSent ? (
              /* PHONE INPUT FORM */
              <form onSubmit={handleSendPhoneOTP} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider mb-2">
                    Mobile Phone Number
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-brand-card border border-brand-border rounded-2xl px-3 py-3 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>

                    <input
                      type="tel"
                      id="input-phone-number"
                      placeholder="98765 43210"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="flex-1 bg-brand-card border border-brand-border rounded-2xl px-4 py-3 text-sm font-semibold text-white placeholder:text-text-muted focus:outline-none focus:border-brand-primary"
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="btn-send-otp"
                  className="w-full h-12 bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-[0.98] mt-2"
                >
                  Send Security Code
                </button>
              </form>
            ) : (
              /* OTP DIGITS VERIFICATION FORM */
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                      4-Digit Security Code
                    </label>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-xs text-brand-primary font-bold hover:underline"
                    >
                      Change Number
                    </button>
                  </div>

                  <div className="flex gap-3 justify-center">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`otp-input-${idx}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => {
                          const val = e.target.value;
                          const newDigits = [...otpDigits];
                          newDigits[idx] = val;
                          setOtpDigits(newDigits);
                          // Auto move to next input
                          if (val && idx < 3) {
                            const nextEl = document.getElementById(`otp-input-${idx + 1}`);
                            if (nextEl) nextEl.focus();
                          }
                        }}
                        className="w-12 h-14 bg-brand-card border-2 border-brand-border text-center text-xl font-black text-white rounded-2xl focus:outline-none focus:border-brand-primary"
                      />
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  {resendTimer > 0 ? (
                    <p className="text-xs text-text-muted font-medium">
                      Resend code in <span className="text-brand-primary font-bold">{resendTimer}s</span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      className="text-xs text-brand-primary font-bold hover:underline flex items-center gap-1 mx-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Resend Security Code
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  id="btn-verify-otp"
                  className="w-full h-12 bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-[0.98]"
                >
                  Verify & Continue
                </button>
              </form>
            )}
          </div>

          <div className="text-center pt-4 text-[11px] text-text-muted">
            <p>Demo helper: Code is pre-filled for testing</p>
          </div>
        </div>
      )}

      {/* STEP 3: EMAIL & PASSWORD FORM */}
      {authStep === 'email-form' && (
        <div className="flex-1 flex flex-col justify-between animate-fadeIn">
          <div>
            <button
              onClick={() => { setErrorMsg(null); setAuthStep('login'); }}
              className="flex items-center gap-1.5 text-xs text-brand-primary font-bold mb-4 hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Options
            </button>

            <h2 className="text-xl font-black font-display text-white mb-1">
              {authMode === 'signin' ? 'Sign In with Email' : 'Create One8 Account'}
            </h2>
            <p className="text-xs text-text-muted mb-6">
              {authMode === 'signin'
                ? 'Enter your registered credentials to access your account'
                : 'Sign up with email to start tracking your sports journey'}
            </p>

            <form onSubmit={handleEmailAuthSubmit} className="space-y-4">
              
              {/* Full Name field in Sign Up mode */}
              {authMode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="input-full-name"
                    placeholder="e.g. Aarav Sharma"
                    value={fullNameInput}
                    onChange={(e) => setFullNameInput(e.target.value)}
                    className="w-full bg-brand-card border border-brand-border rounded-2xl px-4 py-3 text-sm font-semibold text-white placeholder:text-text-muted focus:outline-none focus:border-brand-primary"
                  />
                </div>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="input-email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-card border border-brand-border rounded-2xl px-4 py-3 text-sm font-semibold text-white placeholder:text-text-muted focus:outline-none focus:border-brand-primary"
                  autoFocus
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                    Password
                  </label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => setErrorMsg('Password reset instructions sent to your email address.')}
                      className="text-xs text-brand-primary font-bold hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="input-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-brand-card border border-brand-border rounded-2xl pl-4 pr-11 py-3 text-sm font-semibold text-white placeholder:text-text-muted focus:outline-none focus:border-brand-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              {authMode === 'signin' && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="checkbox-remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-brand-primary rounded"
                  />
                  <label htmlFor="checkbox-remember" className="text-xs text-text-muted font-medium cursor-pointer">
                    Remember me on this device
                  </label>
                </div>
              )}

              <button
                type="submit"
                id="btn-submit-email-auth"
                className="w-full h-12 bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-[0.98] mt-4"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>

          <div className="text-center pt-4 border-t border-brand-border/40 mt-4">
            <p className="text-xs text-text-muted">
              {authMode === 'signin' ? (
                <>
                  Need an account?{' '}
                  <button
                    onClick={() => { setAuthMode('signup'); setErrorMsg(null); }}
                    className="text-brand-primary font-bold hover:underline"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already registered?{' '}
                  <button
                    onClick={() => { setAuthMode('signin'); setErrorMsg(null); }}
                    className="text-brand-primary font-bold hover:underline"
                  >
                    Sign In
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* STEP 4: POST-LOGIN ONBOARDING - ROLE SELECTION */}
      {authStep === 'role-select' && (
        <div className="flex-1 flex flex-col justify-between animate-fadeIn">
          <div>
            <div className="mb-5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">
                Step 1 of 2
              </span>
              <h2 className="text-xl font-black font-display text-white mt-2">
                How will you use One8Sports?
              </h2>
              <p className="text-xs text-text-muted mt-1">
                Select all roles that apply to customize your experience. You can choose multiple.
              </p>
            </div>

            {/* MULTI-ROLE SELECTION CARDS WITH QUICK ACTION GRADIENT STYLING */}
            <div className="space-y-3 mb-6">
              {rolesConfig.map((item) => {
                const isSelected = selectedRoles.includes(item.role);
                return (
                  <button
                    key={item.role}
                    type="button"
                    id={`role-select-${item.role.toLowerCase().replace(' ', '-')}`}
                    onClick={() => handleToggleRole(item.role)}
                    className={`w-full flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl ${item.bgGradient} text-left border relative overflow-hidden transition-all duration-300 cursor-pointer active:scale-[0.98] ${
                      isSelected
                        ? `${item.activeBorder} ${item.activeShadow} ring-2 ${item.ring} ring-offset-2 ring-offset-[#080D18]`
                        : `${item.border} ${item.shadow} opacity-90 hover:opacity-100 hover:scale-[1.01]`
                    }`}
                  >
                    {/* Ambient light reflection in top corner */}
                    <div className="absolute -top-6 -right-6 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

                    {/* Quick action style icon container */}
                    <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 shadow-inner backdrop-blur-sm relative z-10 transition-transform duration-300">
                      {item.icon}
                    </div>

                    {/* Text labels */}
                    <div className="flex-1 min-w-0 relative z-10">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-base font-black text-white leading-tight drop-shadow-sm">{item.label}</h4>
                      </div>
                      <p className="text-[11px] sm:text-xs text-white/90 mt-0.5 line-clamp-1">{item.desc}</p>
                    </div>

                    {/* Checkbox Icon */}
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all relative z-10 shadow-sm ${
                      isSelected ? item.checkBg : 'border-white/40 bg-black/30'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-2.5 pt-2 border-t border-brand-border/40">
            <button
              id="btn-roles-continue"
              onClick={() => setAuthStep('profile-setup')}
              className="w-full h-12 bg-brand-primary hover:bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-brand-primary/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Continue ({selectedRoles.length} Selected)
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              id="btn-roles-skip"
              onClick={() => {
                setSelectedRoles(['Athlete']);
                setAuthStep('profile-setup');
              }}
              className="w-full py-2 text-xs font-semibold text-text-muted hover:text-white transition-all text-center"
            >
              Skip for now
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: MINIMAL PROFILE SETUP */}
      {authStep === 'profile-setup' && (
        <div className="flex-1 flex flex-col justify-between animate-fadeIn">
          <div>
            <div className="mb-5">
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border transition-all duration-300 ${activeSportTheme.badgeStyle}`}>
                Step 2 of 2
              </span>
              <h2 className="text-xl font-black font-display text-white mt-2">
                Complete Your Profile
              </h2>
              <p className="text-xs text-text-muted mt-1">
                Just a few quick details to personalize your sports feed
              </p>
            </div>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  id="profile-input-name"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-brand-card border border-brand-border rounded-2xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:border-brand-primary transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              {/* City / Hub */}
              <div>
                <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                  Sports Hub / City
                </label>
                <div className="relative">
                  <MapPin className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${activeSportTheme.iconColor}`} />
                  <select
                    id="profile-select-city"
                    value={profileCity}
                    onChange={(e) => setProfileCity(e.target.value)}
                    className="w-full bg-brand-card border border-brand-border rounded-2xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none focus:border-brand-primary appearance-none cursor-pointer"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                  </select>
                </div>
              </div>

              {/* Primary Sport with 7 Quick Action Styled Buttons and Dynamic State Change */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                    Primary Sport
                  </label>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border transition-all duration-300 ${activeSportTheme.badgeStyle}`}>
                    {activeSportTheme.icon} {activeSportTheme.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {sportsConfig.map((item, idx) => {
                    const isSelected = primarySport === item.sport;
                    const isLastOdd = idx === sportsConfig.length - 1; // Hockey (7th)
                    return (
                      <button
                        type="button"
                        key={item.sport}
                        id={`sport-btn-${item.sport.toLowerCase()}`}
                        onClick={() => setPrimarySport(item.sport)}
                        className={`flex items-center gap-2.5 p-3 rounded-2xl text-left border relative overflow-hidden transition-all duration-300 cursor-pointer active:scale-95 ${
                          isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          isSelected
                            ? `${item.bgGradient} ${item.activeBorder} ${item.activeShadow} ring-2 ${item.ring} text-white ring-offset-2 ring-offset-[#080D18]`
                            : `${item.unselectedBg} border opacity-80 hover:opacity-100 hover:scale-[1.02]`
                        }`}
                      >
                        {/* Subtle ambient light reflection in top corner */}
                        {isSelected && (
                          <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/15 rounded-full blur-lg pointer-events-none"></div>
                        )}

                        <span className="text-xl shrink-0 relative z-10">{item.icon}</span>
                        <div className="flex-1 min-w-0 relative z-10">
                          <span className="text-xs sm:text-sm font-black block leading-tight truncate">
                            {item.label}
                          </span>
                          <span className={`text-[9px] block uppercase font-bold mt-0.5 tracking-wider ${
                            isSelected ? 'text-white/80' : 'text-white/50'
                          }`}>
                            {isSelected ? 'Active Sport' : 'Select'}
                          </span>
                        </div>

                        {/* Selected indicator check badge */}
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-white relative z-10 transition-all ${
                          isSelected ? 'bg-white/30 backdrop-blur-sm' : 'border border-white/20 opacity-30'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-brand-border/40 mt-6">
            <button
              id="btn-finish-onboarding"
              onClick={handleFinalSubmit}
              className={`w-full h-12 text-white font-bold text-sm rounded-2xl shadow-lg transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer ${activeSportTheme.btnGradient}`}
            >
              <span>Enter One8Sports with {activeSportTheme.label}</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
