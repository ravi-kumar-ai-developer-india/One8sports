import React, { useState, useEffect } from 'react';
import { AthleteProfile, PlayingLevel, SportType } from '../types';
import {
  Award,
  Shield,
  CheckCircle,
  Video,
  Star,
  FileText,
  ChevronRight,
  MapPin,
  Users,
  Ruler,
  Scale,
  Clock,
  Trophy,
  Sparkles,
  ShieldCheck,
  Zap,
  Play,
  X,
  MessageSquare,
  Share2,
  TrendingUp,
  Target,
  ArrowRight,
  Check,
  Flame,
  BadgeCheck
} from 'lucide-react';

interface PlayerProfileProps {
  athlete?: AthleteProfile | null;
  onFollow: (id: string) => void;
  isOwnProfile?: boolean;
  currentUser?: { name: string; city: string; sport?: SportType; email?: string };
}

interface LevelTheme {
  name: string;
  badgeLabel: string;
  badgeIcon: string;
  heroGradient: string;
  heroGlow: string;
  heroBorder: string;
  statCardGradient: string;
  statCardBorder: string;
  statCardGlow: string;
  accentText: string;
  radarFill: string;
  radarStroke: string;
  pillActive: string;
  advancementTitle: string;
  advancementSubtitle: string;
  currentMilestoneSummary: string;
  milestones: {
    title: string;
    desc: string;
    status: 'completed' | 'in-progress' | 'upcoming';
    metric: string;
  }[];
}

const LEVEL_THEMES: Record<PlayingLevel, LevelTheme> = {
  District: {
    name: 'District Level',
    badgeLabel: 'District Grassroots Tier',
    badgeIcon: '📍',
    heroGradient: 'bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-950',
    heroGlow: 'shadow-[0_16px_45px_rgba(16,185,129,0.28)]',
    heroBorder: 'border-emerald-400/40',
    statCardGradient: 'bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900',
    statCardBorder: 'border-emerald-400/40',
    statCardGlow: 'shadow-[0_8px_25px_rgba(16,185,129,0.22)]',
    accentText: 'text-emerald-300',
    radarFill: 'rgba(16, 185, 129, 0.4)',
    radarStroke: '#10B981',
    pillActive: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 border-emerald-400 font-bold',
    advancementTitle: 'Path to State Championship',
    advancementSubtitle: 'Complete verified district milestones to qualify for state zonal trials',
    currentMilestoneSummary: '3 of 4 District Verification Milestones Completed',
    milestones: [
      {
        title: 'Grassroots Biometric Baseline',
        desc: 'Computer vision drill assessment and kinematics logged',
        status: 'completed',
        metric: 'Score 85+'
      },
      {
        title: 'District League Fixtures',
        desc: 'Participate in official local district matches',
        status: 'completed',
        metric: '3 Matches Logged'
      },
      {
        title: 'Coach Drill Endorsement',
        desc: 'Verified drill sign-off from licensed academy coach',
        status: 'in-progress',
        metric: 'In Review'
      },
      {
        title: 'State Zonal Selection Trial',
        desc: 'Qualify through district association top-16 ranking',
        status: 'upcoming',
        metric: 'Next Stage'
      }
    ]
  },
  State: {
    name: 'State Level',
    badgeLabel: 'State Championship Tier',
    badgeIcon: '🏛️',
    heroGradient: 'bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-950',
    heroGlow: 'shadow-[0_16px_45px_rgba(245,158,11,0.3)]',
    heroBorder: 'border-amber-400/40',
    statCardGradient: 'bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-900',
    statCardBorder: 'border-amber-400/40',
    statCardGlow: 'shadow-[0_8px_25px_rgba(245,158,11,0.22)]',
    accentText: 'text-amber-300',
    radarFill: 'rgba(245, 158, 11, 0.4)',
    radarStroke: '#F59E0B',
    pillActive: 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 border-amber-300 font-black',
    advancementTitle: 'Path to National Circuit',
    advancementSubtitle: 'Excel in state tournaments to unlock national scouting pipelines',
    currentMilestoneSummary: 'Top 8% Performance Tier in State Championship Fixtures',
    milestones: [
      {
        title: 'State Championship Appearance',
        desc: 'Represented district squad in official state fixtures',
        status: 'completed',
        metric: 'Quarter-Finalist'
      },
      {
        title: 'AIT Biomechanical Index > 88',
        desc: 'Sprint burst, kinematics and consistency verified',
        status: 'completed',
        metric: 'Index 90.2'
      },
      {
        title: 'Zonal Talent Radar Ranking',
        desc: 'Top 10% performance tier in regional state matches',
        status: 'in-progress',
        metric: 'Rank #7 State'
      },
      {
        title: 'National Academy Talent Trials',
        desc: 'Nomination for National Sports Authority talent assessment',
        status: 'upcoming',
        metric: 'Upcoming'
      }
    ]
  },
  National: {
    name: 'National Level',
    badgeLabel: 'National Circuit Tier',
    badgeIcon: '🇮🇳',
    heroGradient: 'bg-gradient-to-br from-red-600 via-rose-700 to-red-950',
    heroGlow: 'shadow-[0_16px_45px_rgba(239,68,68,0.32)]',
    heroBorder: 'border-red-400/40',
    statCardGradient: 'bg-gradient-to-br from-red-600 via-rose-700 to-red-900',
    statCardBorder: 'border-red-400/40',
    statCardGlow: 'shadow-[0_8px_25px_rgba(239,68,68,0.22)]',
    accentText: 'text-rose-300',
    radarFill: 'rgba(239, 68, 68, 0.4)',
    radarStroke: '#EF4444',
    pillActive: 'bg-red-600 text-white shadow-lg shadow-red-600/30 border-red-400 font-black',
    advancementTitle: 'Path to Pro & International Pipeline',
    advancementSubtitle: 'Elite national athlete radar active for professional franchise scouting',
    currentMilestoneSummary: 'Selected for National Junior Squad & Pro Watchlist',
    milestones: [
      {
        title: 'National Championship Selection',
        desc: 'Represented state in official national circuit championship',
        status: 'completed',
        metric: 'National Squad'
      },
      {
        title: 'Elite AIT Kinematics Verification',
        desc: 'Computer Vision drill scores ranked in national 92nd percentile',
        status: 'completed',
        metric: 'Top 3% National'
      },
      {
        title: 'Pro Franchise Talent Watchlist',
        desc: 'Profile flagged for high-performance scouting inquiry',
        status: 'in-progress',
        metric: 'Active Watchlist'
      },
      {
        title: 'National Development Camp',
        desc: 'Official high-performance training camp call-up',
        status: 'upcoming',
        metric: 'Upcoming Q3'
      }
    ]
  },
  International: {
    name: 'International / Elite',
    badgeLabel: 'International Elite Tier',
    badgeIcon: '🌍',
    heroGradient: 'bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554]',
    heroGlow: 'shadow-[0_16px_45px_rgba(37,99,235,0.32)]',
    heroBorder: 'border-blue-400/40',
    statCardGradient: 'bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554]',
    statCardBorder: 'border-blue-400/40',
    statCardGlow: 'shadow-[0_8px_25px_rgba(37,99,235,0.22)]',
    accentText: 'text-blue-300',
    radarFill: 'rgba(37, 99, 235, 0.4)',
    radarStroke: '#2563EB',
    pillActive: 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border-blue-400 font-black',
    advancementTitle: 'Global Federation & World Tour',
    advancementSubtitle: 'Representing country at international events and world tournaments',
    currentMilestoneSummary: 'Representing Country at International Fixtures',
    milestones: [
      {
        title: 'International Event Debut',
        desc: 'Represented national federation abroad',
        status: 'completed',
        metric: 'Official Fixture'
      },
      {
        title: 'Global World Ranking',
        desc: 'Active world ranking tier in sport federation',
        status: 'in-progress',
        metric: 'Top 150 Global'
      },
      {
        title: 'Sponsorship Readiness',
        desc: 'SuperProfile verified for brand partnerships',
        status: 'completed',
        metric: 'Verified'
      },
      {
        title: 'Major Championship Podium',
        desc: 'Target medal contention at continental championships',
        status: 'upcoming',
        metric: 'Target'
      }
    ]
  }
};

export default function MobilePlayerProfile({
  athlete,
  onFollow,
  isOwnProfile = false,
  currentUser
}: PlayerProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'stats' | 'performance' | 'videos'>('overview');
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  // Safe fallback to active user profile
  const profile: AthleteProfile = athlete || {
    id: 'user-profile-active',
    name: currentUser?.name || 'Aryan Sharma',
    sport: currentUser?.sport || 'Cricket',
    city: currentUser?.city || 'Mumbai',
    state: 'Maharashtra',
    age: 19,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop',
    rating: 4.9,
    scoutRating: 92,
    competitiveLevel: 'District',
    height: "5'10\"",
    weight: '70 kg',
    experience: '2 Yrs Grassroots',
    matchesPlayed: 8,
    stats: [
      { label: 'Scout Index', value: '92.4' },
      { label: 'Playing Level', value: 'District' },
      { label: 'Matches', value: '8' },
      { label: 'Rating', value: '4.9' }
    ],
    consistency: 86,
    technique: 89,
    mentalStrength: 85,
    fitness: 91,
    strengths: ['Grassroots Agility', 'Match Focus', 'Burst Speed'],
    bio: 'Dedicated grassroots athlete registered on One8Sports. Actively competing in district fixtures, verified coach mentorship sessions, and computer vision AIT drill evaluations.',
    following: false,
    followers: 18
  };

  // State to support interactive competition level preview switcher
  const [selectedLevel, setSelectedLevel] = useState<PlayingLevel>(() => profile.competitiveLevel || 'District');

  // Synchronize when the athlete prop changes
  useEffect(() => {
    if (athlete?.competitiveLevel) {
      setSelectedLevel(athlete.competitiveLevel);
    }
  }, [athlete?.competitiveLevel]);

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const cycleNextLevel = () => {
    const levels: PlayingLevel[] = ['District', 'State', 'National'];
    const currentIndex = levels.indexOf(selectedLevel);
    const nextLevel = levels[(currentIndex + 1) % levels.length];
    setSelectedLevel(nextLevel);
    showToast(`Switched preview to ${nextLevel} Level (${nextLevel === 'District' ? 'Green' : nextLevel === 'State' ? 'Golden Yellow' : 'Vibrant Red'}) UI layout!`);
  };

  const currentTheme = LEVEL_THEMES[selectedLevel] || LEVEL_THEMES.District;

  // Radar chart mathematical geometry
  const width = 220;
  const height = 220;
  const centerX = width / 2;
  const centerY = height / 2;
  const maxRadius = 80;

  const angleRad = (deg: number) => (deg - 90) * (Math.PI / 180);

  const attributes = [
    { label: 'Consistency', value: profile.consistency || 85, deg: 0 },
    { label: 'Technique', value: profile.technique || 88, deg: 90 },
    { label: 'Mental Strength', value: profile.mentalStrength || 86, deg: 180 },
    { label: 'Fitness & Agility', value: profile.fitness || 90, deg: 270 }
  ];

  const pointsStr = attributes
    .map((attr) => {
      const radius = (attr.value / 100) * maxRadius;
      const x = centerX + radius * Math.cos(angleRad(attr.deg));
      const y = centerY + radius * Math.sin(angleRad(attr.deg));
      return `${x},${y}`;
    })
    .join(' ');

  const gridRingPoints = (percent: number) => {
    const radius = percent * maxRadius;
    return attributes
      .map((attr) => {
        const x = centerX + radius * Math.cos(angleRad(attr.deg));
        const y = centerY + radius * Math.sin(angleRad(attr.deg));
        return `${x},${y}`;
      })
      .join(' ');
  };

  const getAxisLines = () => {
    return attributes.map((attr, idx) => {
      const x = centerX + maxRadius * Math.cos(angleRad(attr.deg));
      const y = centerY + maxRadius * Math.sin(angleRad(attr.deg));
      return (
        <line
          key={idx}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="1.5"
        />
      );
    });
  };

  const getLabelCoords = (deg: number) => {
    const labelRadius = maxRadius + 22;
    const x = centerX + labelRadius * Math.cos(angleRad(deg));
    const y = centerY + labelRadius * Math.sin(angleRad(deg));
    let textAnchor = 'middle';
    if (deg === 90) textAnchor = 'start';
    if (deg === 270) textAnchor = 'end';
    return { x, y, textAnchor };
  };

  const compositeScore = Math.round(
    ((profile.consistency || 85) +
      (profile.technique || 88) +
      (profile.mentalStrength || 86) +
      (profile.fitness || 90)) /
      4
  );

  return (
    <div className="flex-1 w-full bg-[#080D18] text-white overflow-y-auto px-3 sm:px-6 md:px-8 py-5 pb-28 select-none max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastNotice && (
        <div className="mb-4 bg-emerald-500/20 border border-emerald-400/50 p-3 rounded-2xl flex items-center justify-between text-xs sm:text-sm text-emerald-200 animate-in fade-in shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-medium">{toastNotice}</span>
          </div>
          <button
            onClick={() => setToastNotice(null)}
            className="text-emerald-400 hover:text-white p-1 rounded-lg"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Page Header Banner in Vibrant Royal Blue Gradient matching Home Quick Action */}
      <div className="bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554] p-6 sm:p-7 rounded-3xl border border-blue-400/40 shadow-[0_16px_45px_rgba(37,99,235,0.28)] relative overflow-hidden transition-all duration-500 mb-6 group">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white bg-black/35 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm">
                <BadgeCheck className="w-3.5 h-3.5 text-blue-300" />
                Player Dossier & Verification
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm">
              My Sports Profile
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed max-w-2xl">
              Complete verified grassroots athlete record, competition-tier career milestones, biometric radar, and highlight reels.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="px-3.5 py-2 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-black shadow-lg flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Verified SuperProfile
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Level Preview Testing Toggle Bar */}
      <div className="mb-6 bg-gradient-to-r from-[#0E1526] via-[#131D33] to-[#0E1526] border-2 border-white/15 rounded-3xl p-4 sm:p-5 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-1/4 w-64 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 flex items-center gap-1 shadow-md">
                <Zap className="w-3 h-3 fill-slate-950" />
                Live UI Test Mode
              </span>
              <span className="text-xs font-bold text-text-muted">
                Interactive Level Preview Toggle
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white mt-1 flex items-center gap-2">
              <span>Switch Competition Tier Layouts</span>
            </h3>
            <p className="text-xs text-white/70 mt-0.5">
              Select any tier below to test the full-card gradient, color scheme, and advancement roadmap:
            </p>
          </div>

          {/* Large Segmented Level Switcher Buttons */}
          <div className="flex items-center gap-2 bg-black/60 p-2 rounded-2xl border border-white/15 overflow-x-auto scrollbar-none shrink-0">
            {(['District', 'State', 'National', 'International'] as const).map((lvl) => {
              const isCurrent = selectedLevel === lvl;
              const theme = LEVEL_THEMES[lvl];

              // Color specific styling
              const activeClasses =
                lvl === 'District'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-[0_4px_20px_rgba(16,185,129,0.5)] border-emerald-400'
                  : lvl === 'State'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_4px_20px_rgba(245,158,11,0.5)] border-amber-300'
                  : lvl === 'National'
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-[0_4px_20px_rgba(239,68,68,0.5)] border-red-400'
                  : 'bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-700 text-white shadow-[0_4px_20px_rgba(37,99,235,0.5)] border-blue-400';

              const dotColor =
                lvl === 'District'
                  ? 'bg-emerald-400'
                  : lvl === 'State'
                  ? 'bg-amber-400'
                  : lvl === 'National'
                  ? 'bg-red-400'
                  : 'bg-blue-400';

              return (
                <button
                  key={lvl}
                  id={`btn-level-toggle-${lvl.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                  onClick={() => {
                    setSelectedLevel(lvl);
                    showToast(`Switched preview to ${lvl} Tier layout!`);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-black rounded-xl transition-all duration-300 flex items-center gap-2 whitespace-nowrap min-h-[44px] cursor-pointer active:scale-95 border ${
                    isCurrent
                      ? `${activeClasses} ring-2 ring-white/30 scale-105`
                      : 'border-white/10 text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                  aria-pressed={isCurrent}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${dotColor} ${isCurrent ? 'animate-pulse' : 'opacity-70'}`}></span>
                  <span>{theme.badgeIcon}</span>
                  <span>{lvl}</span>
                  {isCurrent && <Check className="w-3.5 h-3.5 stroke-[3] ml-0.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Pill explaining the active layout */}
        <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <span className="text-text-muted">Currently Previewing:</span>
            <span className={`font-black flex items-center gap-1 ${currentTheme.accentText}`}>
              <span>{currentTheme.badgeIcon}</span>
              <span>{currentTheme.name}</span>
              <span>({selectedLevel === 'District' ? 'Vibrant Green Gradient' : selectedLevel === 'State' ? 'Golden Yellow Gradient' : selectedLevel === 'National' ? 'Vibrant Red Gradient' : 'Royal Blue Gradient'})</span>
            </span>
          </div>

          {selectedLevel !== (profile.competitiveLevel || 'District') && (
            <button
              onClick={() => {
                const def = profile.competitiveLevel || 'District';
                setSelectedLevel(def);
                showToast(`Reset back to athlete's original level: ${def}!`);
              }}
              className="text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer ml-auto"
            >
              Reset to Athlete Default ({profile.competitiveLevel || 'District'})
            </button>
          )}
        </div>
      </div>

      {/* Main Responsive Grid: Mobile stacks vertically, Tablet/Desktop spans 12 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Full-Card Gradient Hero Banner & Athlete Credentials */}
        <div className="lg:col-span-5 space-y-6">
          {/* Hero Profile Banner Card with Full-Card Gradient */}
          <div
            className={`rounded-3xl p-6 sm:p-7 border text-center relative overflow-hidden transition-all duration-500 ${currentTheme.heroGradient} ${currentTheme.heroBorder} ${currentTheme.heroGlow}`}
          >
            {/* Ambient glowing light reflections */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-black/25 rounded-full blur-2xl pointer-events-none"></div>

            {/* Level and Sport Header Strip */}
            <div className="flex justify-between items-center mb-5 relative z-10">
              <button
                type="button"
                onClick={cycleNextLevel}
                title="Tap to preview next tier layout (District ➔ State ➔ National)"
                className="text-xs font-black uppercase px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 active:scale-95 backdrop-blur-md text-white border border-white/30 flex items-center gap-1.5 shadow-md transition-all cursor-pointer group"
              >
                <span>{currentTheme.badgeIcon}</span>
                <span className="tracking-wider">{selectedLevel} Level</span>
                <span className="text-[10px] text-white/70 font-normal underline ml-0.5 group-hover:text-white">Switch ⇥</span>
              </button>
              <span className="text-xs font-black uppercase bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/30 tracking-wider">
                {profile.sport}
              </span>
            </div>

            {/* Profile Avatar Lockup */}
            <div className="relative inline-block mb-4 z-10">
              <div className="p-1 rounded-full bg-white/20 backdrop-blur-md shadow-2xl">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-white text-slate-900 text-xs font-black px-2.5 py-1 rounded-full border-2 border-slate-900 shadow-xl flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{profile.scoutRating}</span>
              </div>
            </div>

            {/* Athlete Name & Identity */}
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-1.5">
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-md">
                  {profile.name}
                </h2>
                <BadgeCheck className="w-5 h-5 text-white fill-white/20" />
              </div>
              <p className="text-xs sm:text-sm text-white/90 mt-1.5 flex items-center justify-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-white/80" />
                <span>
                  {profile.city}
                  {profile.state ? `, ${profile.state}` : ''} • Age {profile.age}
                </span>
              </p>
            </div>

            {/* 4-Pillar Biometric Strip */}
            <div className="grid grid-cols-4 gap-2 bg-black/30 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-center mt-5 relative z-10">
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-white/75 flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <Ruler className="w-3 h-3 text-white" /> Ht
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate max-w-full">
                  {profile.height || "5'10\""}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-white/75 flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <Scale className="w-3 h-3 text-white" /> Wt
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate max-w-full">
                  {profile.weight || '70 kg'}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-white/75 flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <Clock className="w-3 h-3 text-white" /> Exp
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate max-w-full">
                  {profile.experience || '2 Yrs'}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-white/75 flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <Trophy className="w-3 h-3 text-white" /> Games
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5">
                  {profile.matchesPlayed || 8}
                </span>
              </div>
            </div>

            {/* Followers, Matches, & AIT Score Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/20 relative z-10 text-center">
              <div>
                <span className="text-base sm:text-lg font-black text-white font-mono block">
                  {profile.followers}
                </span>
                <span className="text-[10px] sm:text-xs text-white/80 font-medium">Followers</span>
              </div>
              <div>
                <span className="text-base sm:text-lg font-black text-white font-mono block">
                  {profile.matchesPlayed || 8}
                </span>
                <span className="text-[10px] sm:text-xs text-white/80 font-medium">Matches</span>
              </div>
              <div>
                <span className="text-base sm:text-lg font-black text-white font-mono block">
                  {profile.scoutRating}
                </span>
                <span className="text-[10px] sm:text-xs text-white/80 font-medium">AIT Index</span>
              </div>
            </div>

            {/* Follow / Message / Share Action CTAs */}
            <div className="mt-5 relative z-10">
              {!isOwnProfile ? (
                <div className="flex gap-2.5">
                  <button
                    id="profile-action-follow"
                    onClick={() => {
                      onFollow(profile.id);
                      showToast(profile.following ? 'Unfollowed athlete' : 'Now following athlete!');
                    }}
                    className={`flex-1 h-11 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2 active:scale-95 ${
                      profile.following
                        ? 'bg-black/40 text-white border border-white/30 hover:bg-black/60'
                        : 'bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {profile.following ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Following</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4" />
                        <span>Follow Athlete</span>
                      </>
                    )}
                  </button>
                  <button
                    id="profile-action-message"
                    onClick={() => showToast(`Scouting inquiry submitted for ${profile.name}!`)}
                    className="flex-1 h-11 bg-black/35 hover:bg-black/50 text-white border border-white/30 text-xs sm:text-sm font-bold rounded-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Contact Scout</span>
                  </button>
                </div>
              ) : (
                <div className="flex gap-2.5">
                  <button
                    id="profile-action-share"
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      showToast('SuperProfile link copied to clipboard!');
                    }}
                    className="flex-1 h-11 bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-bold rounded-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share SuperProfile</span>
                  </button>
                  <button
                    id="profile-action-assessment"
                    onClick={() => showToast('AIT Biomechanical Assessment booked!')}
                    className="flex-1 h-11 bg-black/35 hover:bg-black/50 text-white border border-white/30 text-xs sm:text-sm font-bold rounded-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                  >
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>Book Drill Scan</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Tier Status Snapshot Card */}
          <div className="bg-[#0E1526]/90 rounded-2xl p-4 sm:p-5 border border-white/10 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                <Target className="w-4 h-4 text-brand-primary" />
                Current Tier Status
              </span>
              <span className={`text-xs font-black ${currentTheme.accentText}`}>
                {currentTheme.name}
              </span>
            </div>
            <p className="text-xs text-white/80 leading-relaxed font-medium">
              {currentTheme.currentMilestoneSummary}
            </p>
            <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden mt-3 border border-white/10">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  selectedLevel === 'District'
                    ? 'w-3/4 bg-emerald-500'
                    : selectedLevel === 'State'
                    ? 'w-4/5 bg-amber-500'
                    : 'w-11/12 bg-red-500'
                }`}
              ></div>
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed Content & Advancement Criteria */}
        <div className="lg:col-span-7 space-y-6">
          {/* Responsive Profile Navigation Tabs */}
          <div className="bg-[#0E1526]/90 p-1.5 rounded-2xl border border-white/10 shadow-lg flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {[
              { id: 'overview', label: 'Overview & Pathway', icon: Award },
              { id: 'stats', label: 'Verified Stats', icon: TrendingUp },
              { id: 'performance', label: 'Biometrics Radar', icon: Zap },
              { id: 'videos', label: 'Drill Clips', icon: Video }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-btn-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex-1 py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap min-h-[44px] flex items-center justify-center gap-2 ${
                    isActive
                      ? `${currentTheme.pillActive}`
                      : 'text-text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: OVERVIEW & TIERED ADVANCEMENT ROADMAP */}
          {activeTab === 'overview' && (
            <div className="space-y-5 animate-in fade-in duration-300">
              {/* Tiered Progression Advancement Criteria Card */}
              <div className="bg-[#0E1526] rounded-2xl p-5 border border-white/10 shadow-lg relative overflow-hidden">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-text-muted block">
                      Advancement Criteria & Roadmap
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
                      {currentTheme.advancementTitle}
                    </h3>
                    <p className="text-xs text-white/70 mt-1">
                      {currentTheme.advancementSubtitle}
                    </p>
                  </div>
                  <span className={`text-xs font-black uppercase px-2.5 py-1 rounded-lg border ${currentTheme.heroBorder} bg-black/40`}>
                    {selectedLevel}
                  </span>
                </div>

                {/* Milestone Checklist */}
                <div className="space-y-3">
                  {currentTheme.milestones.map((m, idx) => {
                    const isDone = m.status === 'completed';
                    const isCurrent = m.status === 'in-progress';
                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                          isDone
                            ? 'bg-emerald-500/10 border-emerald-500/30'
                            : isCurrent
                            ? 'bg-amber-500/10 border-amber-500/30'
                            : 'bg-black/30 border-white/10 opacity-70'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isDone
                                ? 'bg-emerald-500 text-white'
                                : isCurrent
                                ? 'bg-amber-500 text-black font-bold'
                                : 'bg-white/10 text-white/50'
                            }`}
                          >
                            {isDone ? (
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            ) : (
                              <span className="text-xs font-bold">{idx + 1}</span>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white">{m.title}</h4>
                            <p className="text-[11px] sm:text-xs text-white/70 mt-0.5">{m.desc}</p>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap shrink-0 ${
                            isDone
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : isCurrent
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : 'bg-white/5 text-white/50 border border-white/10'
                          }`}
                        >
                          {m.metric}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Athlete Bio Card */}
              <div className="bg-[#0E1526] rounded-2xl p-5 border border-white/10 shadow-lg">
                <span className="text-[10px] sm:text-xs text-text-muted block uppercase tracking-wider font-bold mb-2">
                  Athlete Bio & Profile Statement
                </span>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                  {profile.bio}
                </p>
              </div>

              {/* Key Strengths & Traits */}
              <div className="bg-[#0E1526] rounded-2xl p-5 border border-white/10 shadow-lg">
                <span className="text-[10px] sm:text-xs text-text-muted block uppercase tracking-wider font-bold mb-3">
                  Verified Biomechanical Strengths & Traits
                </span>
                <div className="flex flex-wrap gap-2">
                  {profile.strengths.map((str, idx) => (
                    <span
                      key={idx}
                      className="bg-black/40 text-white text-xs px-3 py-1.5 rounded-xl border border-white/15 flex items-center gap-1.5 font-bold shadow-sm"
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${currentTheme.accentText}`} />
                      <span>{str}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VERIFIED STATS WITH FULL-CARD GRADIENT HIGHLIGHT CARDS */}
          {activeTab === 'stats' && (
            <div className="space-y-5 animate-in fade-in duration-300">
              {/* Highlight Cards with Full-Card Gradient Backgrounds matching competition level */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-3">
                  Key Performance Highlights ({currentTheme.name})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3.5">
                  {/* Card 1: Scout Index */}
                  <div
                    className={`${currentTheme.statCardGradient} ${currentTheme.statCardBorder} ${currentTheme.statCardGlow} border rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden transition-all duration-300`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-white fill-white" />
                      Scout Index
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono mt-2 block drop-shadow-sm">
                      {profile.scoutRating}
                    </span>
                    <span className="text-[10px] sm:text-xs text-white/85 font-medium mt-1 block">
                      Top Grassroots Tier
                    </span>
                  </div>

                  {/* Card 2: Competition Tier */}
                  <div
                    className={`${currentTheme.statCardGradient} ${currentTheme.statCardBorder} ${currentTheme.statCardGlow} border rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden transition-all duration-300`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-white" />
                      Competition Tier
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-white font-mono mt-2 block truncate drop-shadow-sm">
                      {selectedLevel}
                    </span>
                    <span className="text-[10px] sm:text-xs text-white/85 font-medium mt-1 block">
                      Active Verified
                    </span>
                  </div>

                  {/* Card 3: Matches Played */}
                  <div
                    className={`${currentTheme.statCardGradient} ${currentTheme.statCardBorder} ${currentTheme.statCardGlow} border rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden transition-all duration-300`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-white" />
                      Games Played
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono mt-2 block drop-shadow-sm">
                      {profile.matchesPlayed || 8}
                    </span>
                    <span className="text-[10px] sm:text-xs text-white/85 font-medium mt-1 block">
                      Official Fixtures
                    </span>
                  </div>

                  {/* Card 4: Technical Composite */}
                  <div
                    className={`${currentTheme.statCardGradient} ${currentTheme.statCardBorder} ${currentTheme.statCardGlow} border rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden transition-all duration-300`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-white fill-white" />
                      Composite Score
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono mt-2 block drop-shadow-sm">
                      {compositeScore}/100
                    </span>
                    <span className="text-[10px] sm:text-xs text-white/85 font-medium mt-1 block">
                      AIT Benchmark
                    </span>
                  </div>
                </div>
              </div>

              {/* General Profile Stats Matrix */}
              <div className="bg-[#0E1526] rounded-2xl p-5 border border-white/10 shadow-lg">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-3">
                  Detailed Attribute Breakdown
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {profile.stats.map((st, idx) => (
                    <div key={idx} className="bg-black/40 p-3 rounded-xl border border-white/10">
                      <span className="text-[10px] text-text-muted block uppercase tracking-wider font-semibold truncate">
                        {st.label}
                      </span>
                      <span className="text-base sm:text-lg font-black text-white mt-1 block font-mono">
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BIOMETRIC RADAR & DRILL PERFORMANCE */}
          {activeTab === 'performance' && (
            <div className="bg-[#0E1526] rounded-3xl p-6 border border-white/10 shadow-lg flex flex-col items-center animate-in fade-in duration-300 relative overflow-hidden">
              <div className="w-full flex justify-between items-center mb-4">
                <div>
                  <span className="text-[10px] sm:text-xs text-text-muted uppercase tracking-wider font-bold block">
                    Computer Vision Drill Kinematics
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white">
                    AIT Biomechanical Skill Profile
                  </h3>
                </div>
                <span
                  className={`text-xs font-black uppercase px-3 py-1 rounded-full border ${currentTheme.heroBorder} bg-black/40 ${currentTheme.accentText}`}
                >
                  {selectedLevel} Radar
                </span>
              </div>

              {/* Dynamic SVG Radar Chart with level-matched color */}
              <div className="relative py-4">
                <svg width={width} height={height} className="overflow-visible">
                  {[0.25, 0.5, 0.75, 1.0].map((ring, idx) => (
                    <polygon
                      key={idx}
                      points={gridRingPoints(ring)}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.12)"
                      strokeWidth="1"
                      strokeDasharray={ring < 1.0 ? '3,3' : undefined}
                    />
                  ))}

                  {getAxisLines()}

                  {/* Level-matched Polygon */}
                  <polygon
                    points={pointsStr}
                    fill={currentTheme.radarFill}
                    stroke={currentTheme.radarStroke}
                    strokeWidth="2.5"
                    className="transition-all duration-700 ease-out"
                  />

                  {attributes.map((attr, idx) => {
                    const { x, y, textAnchor } = getLabelCoords(attr.deg);
                    return (
                      <text
                        key={idx}
                        x={x}
                        y={y + 4}
                        fill="#CBD5E1"
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor={textAnchor}
                      >
                        {attr.label} ({attr.value})
                      </text>
                    );
                  })}
                </svg>
              </div>

              {/* Verified Technical Tier Banner */}
              <div
                className={`mt-6 w-full ${currentTheme.statCardGradient} ${currentTheme.statCardBorder} border rounded-2xl p-4 flex justify-between items-center text-white shadow-lg`}
              >
                <div>
                  <span className="text-[10px] sm:text-xs text-white/80 block uppercase tracking-wider font-bold">
                    Technical Evaluation
                  </span>
                  <span className="text-sm sm:text-base font-black text-white">
                    Verified {selectedLevel} Standard
                  </span>
                </div>
                <span className="text-base sm:text-lg font-black font-mono bg-black/35 px-4 py-1.5 rounded-full border border-white/20">
                  {compositeScore}/100
                </span>
              </div>
            </div>
          )}

          {/* TAB 4: VERIFIED DRILL HIGHLIGHT CLIPS */}
          {activeTab === 'videos' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Verified Drill & Fixture Highlights
                </span>
                <span className="text-xs text-text-muted">2 Available Clips</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: `${profile.sport} Technical Drill Assessment`,
                    dur: '0:45 Mins',
                    cover:
                      'https://images.unsplash.com/photo-1531415080290-bc98545bab3f?w=500&auto=format&fit=crop',
                    drillType: 'Computer Vision Scan'
                  },
                  {
                    title: `${profile.sport} Match Fixture Highlights`,
                    dur: '1:20 Mins',
                    cover:
                      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop',
                    drillType: `${selectedLevel} Fixture`
                  }
                ].map((vid, idx) => (
                  <div
                    key={idx}
                    className="bg-[#0E1526] rounded-2xl border border-white/10 overflow-hidden relative cursor-pointer group hover:border-white/30 transition-all duration-300 shadow-lg"
                    onClick={() => showToast(`Playing highlight clip: "${vid.title}"`)}
                  >
                    <div className="h-36 bg-black/60 relative flex items-center justify-center overflow-hidden">
                      <img
                        src={vid.cover}
                        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                        alt={vid.title}
                        referrerPolicy="no-referrer"
                      />
                      <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center z-10 group-hover:scale-110 transition-transform shadow-xl">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/85 text-[10px] font-mono px-2 py-0.5 rounded-md text-white font-bold border border-white/10">
                        {vid.dur}
                      </span>
                      <span className="absolute top-2 left-2 bg-black/75 text-[10px] px-2 py-0.5 rounded-md text-white font-bold border border-white/10 flex items-center gap-1">
                        <Video className="w-3 h-3 text-brand-primary" />
                        {vid.drillType}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                        {vid.title}
                      </h4>
                      <p className="text-[11px] text-text-muted mt-0.5">
                        Verified {selectedLevel} performance assessment clip
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
