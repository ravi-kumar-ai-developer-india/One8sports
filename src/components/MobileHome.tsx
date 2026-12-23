import React, { useState, useEffect } from 'react';
import { MatchScore, Tournament, AthleteProfile, Coach, PlayingLevel } from '../types';
import {
  Calendar,
  Award,
  ChevronRight,
  ChevronLeft,
  Flame,
  Sparkles,
  Zap,
  Target,
  Trophy,
  Users,
  Compass,
  MessageSquare,
  User,
  MapPin,
  Ruler,
  Scale,
  Clock,
  ExternalLink,
  Plus,
  ShieldCheck,
  X
} from 'lucide-react';

interface MobileHomeProps {
  matches: MatchScore[];
  tournaments: Tournament[];
  athletes: AthleteProfile[];
  coaches: Coach[];
  onNavigateToSection: (section: string) => void;
  onFollowAthlete: (id: string) => void;
  onSelectAthlete?: (athlete: AthleteProfile) => void;
}

export default function MobileHome({
  matches,
  tournaments,
  athletes,
  coaches,
  onNavigateToSection,
  onFollowAthlete,
  onSelectAthlete
}: MobileHomeProps) {
  // Slider state: EXACTLY 3 slides as required
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedAthleteLevel, setSelectedAthleteLevel] = useState<string>('All');
  const [superProfileAthleteModal, setSuperProfileAthleteModal] = useState<AthleteProfile | null>(null);

  // Auto-rotate slider smoothly between the 3 slides with interaction pause
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % 3);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const getLevelBadgeStyle = (level?: PlayingLevel) => {
    switch (level) {
      case 'International':
        return 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-500/40';
      case 'National':
        return 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-300 border-red-500/40';
      case 'State':
        return 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border-amber-500/40';
      case 'District':
      default:
        return 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  const getLevelIcon = (level?: PlayingLevel) => {
    switch (level) {
      case 'International':
        return '🌍';
      case 'National':
        return '🇮🇳';
      case 'State':
        return '🏛️';
      case 'District':
      default:
        return '📍';
    }
  };

  // EXACTLY 3 PROMOTIONAL SLIDES (Green Championship, Blue AIT, Red Ground Booking)
  const slides = [
    {
      id: 'slide-championship',
      badge: 'Championship',
      title: 'All-India Grassroots Cup',
      desc: 'Grassroots tournament platform featuring automated brackets, schedules, and district team registrations.',
      cta: 'Explore Tournaments',
      action: () => onNavigateToSection('tournaments'),
      theme: 'from-[#0F6A2A] via-[#115724] to-[#12411E]',
      border: 'border-emerald-500/30',
      badgeBg: 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300',
      shadow: 'shadow-[0_12px_36px_rgba(15,106,42,0.25)]',
      icon: <Trophy className="w-4 h-4 text-emerald-400" />
    },
    {
      id: 'slide-ait',
      badge: 'AI Talent Identification',
      title: 'AIT • AI Talent Identification',
      desc: 'Biomechanical video drill tracking and athletic trial evaluation across multiple sports disciplines.',
      cta: 'Launch AI Scout',
      action: () => onNavigateToSection('ait'),
      theme: 'from-[#0A192F] via-[#0B2545] to-[#1E3A8A]',
      border: 'border-blue-500/30',
      badgeBg: 'bg-blue-950/70 border-blue-500/40 text-blue-300',
      shadow: 'shadow-[0_12px_36px_rgba(37,99,235,0.25)]',
      icon: <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
    },
    {
      id: 'slide-ground-booking',
      badge: 'Verified Venues',
      title: 'Book Your Game',
      desc: 'Find and reserve verified sports grounds, turfs, and courts near you with instant slot confirmation.',
      cta: 'Explore Grounds',
      action: () => onNavigateToSection('bookings'),
      theme: 'from-[#7F1D1D] via-[#991B1B] to-[#450A0A]',
      border: 'border-red-500/30',
      badgeBg: 'bg-red-950/70 border-red-500/40 text-red-300',
      shadow: 'shadow-[0_12px_36px_rgba(239,68,68,0.25)]',
      icon: <Compass className="w-4 h-4 text-rose-400" />
    }
  ];

  const currentSlide = slides[carouselIndex];

  // EXACT 6 QUICK ACTION BUTTONS MATCHING THE EXACT 6-COLOUR THEME
  const quickActions = [
    {
      id: 'qa-grounds',
      title: 'Find Grounds',
      subtitle: 'Turfs & Courts',
      icon: <Compass className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622]',
      border: 'border-emerald-500/40 hover:border-emerald-300',
      shadow: 'shadow-[0_8px_24px_rgba(16,185,129,0.30)] hover:shadow-[0_14px_32px_rgba(16,185,129,0.50)]',
      ringColor: 'focus-visible:ring-emerald-400',
      onClick: () => onNavigateToSection('bookings')
    },
    {
      id: 'qa-coach',
      title: 'Book a Coach',
      subtitle: 'Verified Mentors',
      icon: <Users className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
      border: 'border-purple-500/40 hover:border-purple-300',
      shadow: 'shadow-[0_8px_24px_rgba(168,85,247,0.30)] hover:shadow-[0_14px_32px_rgba(168,85,247,0.50)]',
      ringColor: 'focus-visible:ring-purple-400',
      onClick: () => onNavigateToSection('coach-live')
    },
    {
      id: 'qa-tournaments',
      title: 'Find Tournaments',
      subtitle: 'Cups & Leagues',
      icon: <Trophy className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#EA580C] via-[#D97706] to-[#7C2D12]',
      border: 'border-amber-400/50 hover:border-amber-300',
      shadow: 'shadow-[0_8px_24px_rgba(245,158,11,0.35)] hover:shadow-[0_14px_32px_rgba(245,158,11,0.55)]',
      ringColor: 'focus-visible:ring-amber-400',
      onClick: () => onNavigateToSection('tournaments')
    },
    {
      id: 'qa-aiscout',
      title: 'AI Scout',
      subtitle: 'Drill Evaluation',
      icon: <Sparkles className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#155E75]',
      border: 'border-cyan-400/40 hover:border-cyan-300',
      shadow: 'shadow-[0_8px_24px_rgba(6,182,212,0.30)] hover:shadow-[0_14px_32px_rgba(6,182,212,0.50)]',
      ringColor: 'focus-visible:ring-cyan-400',
      onClick: () => onNavigateToSection('ait')
    },
    {
      id: 'qa-profile',
      title: 'My Sports Profile',
      subtitle: 'Player Dossier',
      icon: <User className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A]',
      border: 'border-blue-400/40 hover:border-blue-300',
      shadow: 'shadow-[0_8px_24px_rgba(37,99,235,0.30)] hover:shadow-[0_14px_32px_rgba(37,99,235,0.50)]',
      ringColor: 'focus-visible:ring-blue-400',
      onClick: () => onNavigateToSection('profile')
    },
    {
      id: 'qa-community',
      title: 'Join a Community',
      subtitle: 'Grassroots Hub',
      icon: <MessageSquare className="w-5 h-5 text-white" />,
      bgGradient: 'bg-gradient-to-br from-[#BE185D] via-[#DB2777] to-[#70072B]',
      border: 'border-pink-400/40 hover:border-pink-300',
      shadow: 'shadow-[0_8px_24px_rgba(236,72,153,0.30)] hover:shadow-[0_14px_32px_rgba(236,72,153,0.50)]',
      ringColor: 'focus-visible:ring-pink-400',
      onClick: () => onNavigateToSection('community')
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-4 pb-28 select-none max-w-7xl mx-auto w-full">
      {/* ======================================================== */}
      {/* 1. HOMEPAGE SLIDER (EXACTLY 3 SLIDES: GREEN, BLUE, RED)  */}
      {/* ======================================================== */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className={`relative rounded-3xl p-6 sm:p-8 mb-6 min-h-[250px] sm:min-h-[270px] flex flex-col justify-between bg-gradient-to-br ${currentSlide.theme} border ${currentSlide.border} overflow-hidden ${currentSlide.shadow} transition-all duration-500 group`}
      >
        {/* Subtle Ambient Glow and Geometric Background Elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-black/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
          <div>
            <div className="flex justify-between items-center">
              <span
                className={`text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border shadow-sm flex items-center gap-1.5 ${currentSlide.badgeBg}`}
              >
                {currentSlide.icon}
                {currentSlide.badge}
              </span>

              {/* Exact 3 Carousel Dot Indicators with Manual Navigation */}
              <div className="flex gap-2 items-center" aria-label="Slider indicators">
                <button
                  type="button"
                  onClick={() => setCarouselIndex((prev) => (prev === 0 ? 2 : prev - 1))}
                  className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer opacity-80 hover:opacity-100"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCarouselIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      carouselIndex === i ? 'bg-white w-7' : 'bg-white/40 w-2 hover:bg-white/70'
                    }`}
                    title={`Slide ${i + 1}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => setCarouselIndex((prev) => (prev + 1) % 3)}
                  className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer opacity-80 hover:opacity-100"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-display text-white mt-4 leading-tight">
              {currentSlide.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed max-w-xl">
              {currentSlide.desc}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={currentSlide.action}
              className="inline-flex items-center gap-2 bg-white text-slate-950 font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-xl hover:bg-slate-100 transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {currentSlide.cta}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. ANIMATED QUICK ACTIONS SECTION (DISTINCT ACCENT GLOWS) */}
      {/* ======================================================== */}
      <section className="mb-7" aria-label="Quick Actions">
        <div className="flex items-center justify-between mb-3.5 px-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFFFFF]">Quick Actions</h3>
            <span className="text-[10px] font-bold text-[#FACC15] bg-[#FACC15]/10 px-2 py-0.5 rounded-full border border-[#FACC15]/20">
              One-Tap Access
            </span>
          </div>
          <span className="text-[10px] text-[#A7B3C7] font-mono">Platform Features</span>
        </div>

        {/* 6 Responsive Quick Action Buttons with Vibrant Color-Matched Backgrounds (Inspired by the Red Banner) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              type="button"
              id={action.id}
              onClick={action.onClick}
              className={`group p-4 rounded-2xl ${action.bgGradient} border ${action.border} ${action.shadow} flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 ${action.ringColor} focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D18] relative overflow-hidden`}
            >
              {/* Subtle ambient light reflection in top corner */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

              <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-2.5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner relative z-10 backdrop-blur-sm">
                {action.icon}
              </div>
              <span className="text-xs font-black text-white leading-tight block relative z-10 drop-shadow-sm">
                {action.title}
              </span>
              <span className="text-[10px] font-medium text-white/90 mt-1 leading-tight block relative z-10">
                {action.subtitle}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. ATHLETE SUPERPROFILE SECTION (CLEAN ZERO-FAKE DATA)    */}
      {/* ======================================================== */}
      <section className="mb-7" aria-label="Athlete SuperProfiles">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3.5 px-1">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 fill-amber-400 text-amber-400" /> SuperProfiles
              </span>
              <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-400" />
                Registered Athlete SuperProfiles
              </h3>
            </div>
            <p className="text-xs text-[#A7B3C7] mt-1">
              District, state & national level tracking, verified biometric specifications, and game history.
            </p>
          </div>

          <button
            type="button"
            id="view-all-talents"
            onClick={() => onNavigateToSection('discover')}
            className="text-blue-400 text-xs font-bold hover:underline flex items-center gap-0.5 shrink-0 self-start sm:self-auto cursor-pointer"
          >
            All Athletes <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Level Filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-2.5 scrollbar-none">
          {['All', 'National', 'State', 'District'].map((lvl) => {
            const isSel = selectedAthleteLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedAthleteLevel(lvl)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
                  isSel
                    ? 'bg-blue-600 text-white font-black shadow-md border border-blue-500'
                    : 'bg-[#111C2E] text-[#A7B3C7] border border-[#1E293B] hover:text-white'
                }`}
              >
                {lvl === 'National' && '🇮🇳'}
                {lvl === 'State' && '🏛️'}
                {lvl === 'District' && '📍'}
                {lvl === 'All' ? 'All Playing Levels' : `${lvl} Level`}
              </button>
            );
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. VERIFIED COACHES DIRECTORY SECTION (PURPLE GRADIENT)   */}
      {/* ======================================================== */}
      <section className="mb-7" aria-label="Verified Coaches">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 px-1">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                Coaches & Mentorship Network
              </h3>
            </div>
            <p className="text-[11px] text-[#A7B3C7] mt-0.5">
              Certified coaching mentors for trial preparation and biomechanical drills.
            </p>
          </div>

          <button
            type="button"
            id="view-all-coaches"
            onClick={() => onNavigateToSection('coach-live')}
            className="text-purple-400 text-xs font-bold hover:underline flex items-center gap-0.5 shrink-0 self-start sm:self-auto cursor-pointer"
          >
            All Coaches <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Coaches Cards / Clean Empty State (Vibrant Purple Sports Gradient) */}
        {coaches.length === 0 ? (
          <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764] border border-purple-500/40 text-center flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(168,85,247,0.25)] hover:shadow-[0_14px_32px_rgba(168,85,247,0.45)] transition-all duration-300 group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-3 shadow-inner backdrop-blur-sm relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-base font-black text-white relative z-10">No coaches available yet.</h4>
            <p className="text-xs text-white/90 mt-1 max-w-sm relative z-10 leading-relaxed">
              Check back soon for verified coaches. Certified coaches can apply to register their training profile.
            </p>
            <button
              type="button"
              onClick={() => onNavigateToSection('coach-live')}
              className="mt-4 px-5 py-2.5 bg-white text-slate-950 hover:bg-slate-100 rounded-xl text-xs font-black shadow-lg transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer relative z-10"
            >
              <Users className="w-4 h-4 text-purple-700" /> Open Coach Network
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {coaches.map((coach) => (
              <div
                key={coach.id}
                className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764] border border-purple-500/40 shadow-[0_8px_24px_rgba(168,85,247,0.25)] hover:shadow-[0_14px_32px_rgba(168,85,247,0.45)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase bg-white/20 text-white px-2 py-0.5 rounded border border-white/30 backdrop-blur-sm">
                      {coach.sport}
                    </span>
                    <span className="text-xs font-bold text-amber-300">{coach.rating} ★</span>
                  </div>
                  <h4 className="text-xs font-black text-white">{coach.name}</h4>
                  <p className="text-[10px] text-white/80 mt-0.5">{coach.roleTitle || 'Coach'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('coach-live')}
                  className="mt-3 w-full py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-100 text-xs font-black transition-all shadow-md cursor-pointer relative z-10 active:scale-95"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* 5. LIVE & UPCOMING MATCH FIXTURES (RED GRADIENT)         */}
      {/* ======================================================== */}
      <section className="mb-7" aria-label="Matches">
        <div className="flex justify-between items-center mb-3 px-1">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-500" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Live & Upcoming Matches</h3>
          </div>
          <button
            type="button"
            id="view-all-scores"
            onClick={() => onNavigateToSection('live')}
            className="text-red-400 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {matches.length === 0 ? (
          <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A] border border-red-500/40 text-center flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(239,68,68,0.25)] hover:shadow-[0_14px_32px_rgba(239,68,68,0.45)] transition-all duration-300 group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-3 shadow-inner backdrop-blur-sm relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Flame className="w-7 h-7 text-white animate-pulse" />
            </div>
            <h4 className="text-base font-black text-white relative z-10">Book Available</h4>
            <p className="text-xs text-white/90 mt-1 max-w-sm relative z-10 leading-relaxed">
              Discover verified turf slots and court reservations ready for instant play, or start real-time match scoring.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 relative z-10">
              <button
                type="button"
                onClick={() => onNavigateToSection('bookings')}
                className="px-5 py-2.5 bg-white text-slate-950 hover:bg-slate-100 rounded-xl text-xs font-black shadow-lg transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-red-600" /> Book a Ground
              </button>
              <button
                type="button"
                onClick={() => onNavigateToSection('live')}
                className="px-4 py-2.5 bg-red-950/70 hover:bg-red-950 border border-white/25 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Start Match Score
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none snap-x">
            {matches.slice(0, 3).map((match) => (
              <div
                key={match.id}
                id={`home-match-${match.id}`}
                onClick={() => onNavigateToSection('live')}
                className="relative overflow-hidden flex-none w-[270px] rounded-2xl p-4 snap-center bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A] border border-red-500/40 shadow-[0_8px_24px_rgba(239,68,68,0.25)] hover:shadow-[0_14px_32px_rgba(239,68,68,0.45)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 bg-white/20 border border-white/30 rounded text-white backdrop-blur-sm">
                      {match.sport}
                    </span>
                    <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 bg-white text-red-700 rounded shadow-sm">
                      {match.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="space-y-1.5 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{match.teamA.name}</span>
                      <span className="text-xs font-black font-mono text-white">{match.teamA.score}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{match.teamB.name}</span>
                      <span className="text-xs font-black font-mono text-white">{match.teamB.score}</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-white/20 mt-3 pt-2 flex items-center justify-between text-[10px] text-white/80 relative z-10">
                  <span className="truncate max-w-[150px]">{match.venue}</span>
                  <span className="font-mono">{match.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* 6. TOURNAMENTS SECTION (GOLDEN YELLOW GRADIENT)           */}
      {/* ======================================================== */}
      <section className="mb-6" aria-label="Tournaments">
        <div className="flex justify-between items-center mb-3 px-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Grassroots Tournaments</h3>
          </div>
          <button
            type="button"
            id="view-all-tournaments"
            onClick={() => onNavigateToSection('tournaments')}
            className="text-amber-400 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            All Cups <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {tournaments.length === 0 ? (
          <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03] border border-amber-400/50 text-center flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(245,158,11,0.25)] hover:shadow-[0_14px_32px_rgba(245,158,11,0.45)] transition-all duration-300 group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-3 shadow-inner backdrop-blur-sm relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-base font-black text-white relative z-10">No tournaments available right now.</h4>
            <p className="text-xs text-white/90 mt-1 max-w-sm relative z-10 leading-relaxed">
              Be the first organizer to announce a district tournament, cup, or youth league with bracket management.
            </p>
            <button
              type="button"
              onClick={() => onNavigateToSection('tournaments')}
              className="mt-4 px-5 py-2.5 bg-white text-slate-950 hover:bg-slate-100 rounded-xl text-xs font-black shadow-lg transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer relative z-10"
            >
              <Plus className="w-4 h-4 text-amber-700" /> Host a Tournament
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tournaments.slice(0, 2).map((tour) => (
              <div
                key={tour.id}
                className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03] border border-amber-400/50 shadow-[0_8px_24px_rgba(245,158,11,0.25)] hover:shadow-[0_14px_32px_rgba(245,158,11,0.45)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-between gap-3 group"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[9px] font-black uppercase text-white bg-white/20 border border-white/30 px-1.5 py-0.5 rounded backdrop-blur-sm">
                      {tour.sport}
                    </span>
                    <span className="text-[10px] text-white/80 font-mono">{tour.city}</span>
                  </div>
                  <h4 className="text-xs font-black text-white truncate">{tour.title}</h4>
                  <p className="text-[10px] text-white/85 mt-0.5">Pool: {tour.prizePool}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('tournaments')}
                  className="bg-white text-slate-950 text-xs font-black px-4 py-2 rounded-xl hover:bg-slate-100 transition-all shadow-md cursor-pointer relative z-10 active:scale-95"
                >
                  Details
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* ATHLETE SUPERPROFILE MODAL                                */}
      {/* ======================================================== */}
      {superProfileAthleteModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#111C2E] border border-[#1E293B] rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSuperProfileAthleteModal(null)}
              className="absolute top-4 right-4 text-[#A7B3C7] hover:text-white w-8 h-8 rounded-full bg-[#101827] flex items-center justify-center border border-[#1E293B] transition-all cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 border-b border-[#1E293B] pb-3">
              <span className="p-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-slate-950" /> SUPERPROFILE
              </span>
              <div>
                <h3 className="text-sm font-black text-white">{superProfileAthleteModal.name}</h3>
                <p className="text-[10px] text-[#A7B3C7]">Athletic Profile Dossier</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-[#080D18] p-4 rounded-2xl border border-[#1E293B]">
              <img
                src={superProfileAthleteModal.avatarUrl}
                alt={superProfileAthleteModal.name}
                className="w-16 h-16 rounded-2xl object-cover border border-blue-500/40 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${getLevelBadgeStyle(superProfileAthleteModal.competitiveLevel)}`}>
                    {getLevelIcon(superProfileAthleteModal.competitiveLevel)} {superProfileAthleteModal.competitiveLevel || 'District'} Level
                  </span>
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    {superProfileAthleteModal.sport}
                  </span>
                </div>
                <h4 className="text-base font-black text-white mt-1.5 truncate">{superProfileAthleteModal.name}</h4>
                <p className="text-xs text-[#A7B3C7]">
                  {superProfileAthleteModal.city} • Age {superProfileAthleteModal.age}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#080D18] p-3 rounded-xl border border-[#1E293B]">
                <span className="text-[9px] uppercase font-bold text-[#A7B3C7] flex items-center justify-center gap-1">
                  <Ruler className="w-3 h-3 text-blue-400" /> Height
                </span>
                <span className="text-xs font-bold text-white mt-1 block">{superProfileAthleteModal.height || "5'10\""}</span>
              </div>
              <div className="bg-[#080D18] p-3 rounded-xl border border-[#1E293B]">
                <span className="text-[9px] uppercase font-bold text-[#A7B3C7] flex items-center justify-center gap-1">
                  <Scale className="w-3 h-3 text-emerald-400" /> Weight
                </span>
                <span className="text-xs font-bold text-white mt-1 block">{superProfileAthleteModal.weight || '70 kg'}</span>
              </div>
              <div className="bg-[#080D18] p-3 rounded-xl border border-[#1E293B]">
                <span className="text-[9px] uppercase font-bold text-[#A7B3C7] flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" /> Matches
                </span>
                <span className="text-xs font-bold text-white mt-1 block">{superProfileAthleteModal.matchesPlayed || 1}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onSelectAthlete) onSelectAthlete(superProfileAthleteModal);
                setSuperProfileAthleteModal(null);
              }}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>View Full Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
