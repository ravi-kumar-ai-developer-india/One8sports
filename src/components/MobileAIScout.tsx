import React, { useState } from 'react';
import { AthleteProfile, PlayingLevel } from '../types';
import {
  Award,
  Zap,
  UploadCloud,
  CheckCircle,
  TrendingUp,
  Sparkles,
  Activity,
  FileText,
  Search,
  MapPin,
  Send,
  Compass,
  Play,
  RotateCcw,
  Target,
  Dumbbell,
  ShieldCheck,
  ChevronRight,
  UserCheck,
  Ruler,
  Scale,
  Clock,
  Trophy,
  X,
  Shield,
  Star
} from 'lucide-react';

interface AIScoutProps {
  currentAthlete?: AthleteProfile | null;
  athletes?: AthleteProfile[];
  onBack?: () => void;
}

// Any sport configuration for AIT
interface SportConfig {
  sport: string;
  badge: string;
  coach: string;
  academy: string;
  drillExamples: string[];
  metrics: { label: string; unit: string; benchmark: string; defaultValue: number }[];
}

const ALL_SPORTS_CONFIG: Record<string, SportConfig> = {
  Cricket: {
    sport: 'Cricket',
    badge: 'Spin & Bowling Kinematics',
    coach: 'One8 Biomechanics Engine',
    academy: 'Grassroots Performance Criteria',
    drillExamples: ['Flight, drift & turn release drill', 'Power cover-drive & pull timing', 'Reflex reaction catching'],
    metrics: [
      { label: 'Spin Bowling Flight & Drift Control', unit: '/ 100', benchmark: 'Standard Benchmark', defaultValue: 90 },
      { label: 'Bowling Release Velocity & Seam Angle', unit: '/ 100', benchmark: 'Standard Release', defaultValue: 88 },
      { label: 'Fielding Reflex & Reaction (ms)', unit: '/ 100', benchmark: '< 200ms Reaction', defaultValue: 92 },
      { label: 'Running Between Wickets Acceleration', unit: '/ 100', benchmark: '3.2s 22-yard', defaultValue: 87 },
      { label: 'Match Situation Composure', unit: '/ 100', benchmark: 'Consistency Index', defaultValue: 90 }
    ]
  },
  Football: {
    sport: 'Football',
    badge: 'Ball Control & Burst Acceleration',
    coach: 'One8 Vision Analyzer',
    academy: 'Grassroots Football Standard',
    drillExamples: ['First-touch orientation drill', '20m burst dribble & directional cut', 'Box shooting under pressure'],
    metrics: [
      { label: 'Tactical Positioning & Spatial IQ', unit: '/ 100', benchmark: 'Grassroots Index', defaultValue: 91 },
      { label: 'Sprint & First-Step Acceleration', unit: '/ 100', benchmark: '3.9s 30m', defaultValue: 92 },
      { label: 'Ball Control & First Touch Orientation', unit: '/ 100', benchmark: 'Clean Control', defaultValue: 89 },
      { label: 'Shooting Velocity & Accuracy', unit: '/ 100', benchmark: '90+ km/h Target', defaultValue: 88 },
      { label: 'High-Intensity Pressing Stamina', unit: '/ 100', benchmark: 'Yo-Yo Standard', defaultValue: 93 }
    ]
  },
  Badminton: {
    sport: 'Badminton',
    badge: 'Footwork & Smash Velocity',
    coach: 'One8 Court Analyzer',
    academy: 'High-Performance Racket Standard',
    drillExamples: ['6-corner shadow footwork drill', 'Steep overhead jump smash', 'Deceptive net tumbling drop'],
    metrics: [
      { label: 'Court Transition & Shadow Footwork', unit: '/ 100', benchmark: '0.8s transition', defaultValue: 93 },
      { label: 'Smash Velocity & Wrist Snap', unit: '/ 100', benchmark: 'Fast Snap', defaultValue: 91 },
      { label: 'Net Deception & Wrist Control', unit: '/ 100', benchmark: 'Precision Net Drop', defaultValue: 90 },
      { label: 'Court Recovery & Jump Landing Index', unit: '/ 100', benchmark: 'Balanced Recovery', defaultValue: 89 },
      { label: '3-Set Aerobic Stamina Capacity', unit: '/ 100', benchmark: 'Match Endurance', defaultValue: 92 }
    ]
  },
  Kabaddi: {
    sport: 'Kabaddi',
    badge: 'Raid Agility & Tackle Grip',
    coach: 'One8 Mat Analyzer',
    academy: 'Grassroots Kabaddi Standard',
    drillExamples: ['Chain tackle coordination', 'Raid toe-touch & lateral escape', 'Corner ankle hold grip lock'],
    metrics: [
      { label: 'Anticipation & Tackle Coordination', unit: '/ 100', benchmark: 'Mat Coordination', defaultValue: 92 },
      { label: 'Raid Burst Speed & Toe Reach', unit: '/ 100', benchmark: '2.0m reach', defaultValue: 91 },
      { label: 'Escape Agility & Body Spin', unit: '/ 100', benchmark: '0.35s turn', defaultValue: 89 },
      { label: 'Tackle Grip & Ankle Lock Force', unit: '/ 100', benchmark: 'Grip Strength', defaultValue: 93 },
      { label: 'Match Tactics & Composure', unit: '/ 100', benchmark: 'Tactical Rating', defaultValue: 91 }
    ]
  },
  Athletics: {
    sport: 'Athletics',
    badge: 'Acceleration & Stride Cadence',
    coach: 'One8 Track Engine',
    academy: 'Standard Sprint Metrics',
    drillExamples: ['30m flying start sprint', 'Triple jump & reactive plyometrics', 'Block start explosive launch'],
    metrics: [
      { label: '0-30m Pure Explosive Acceleration', unit: '/ 100', benchmark: '3.9s sprint', defaultValue: 94 },
      { label: 'Stride Cadence & Ground Contact Time', unit: '/ 100', benchmark: '< 0.12s contact', defaultValue: 91 },
      { label: 'Vertical Force Production', unit: '/ 100', benchmark: '60+ cm jump', defaultValue: 92 },
      { label: 'Reaction off Start Gun Reflex', unit: '/ 100', benchmark: '0.15s reaction', defaultValue: 90 },
      { label: 'Speed Endurance & Form Retention', unit: '/ 100', benchmark: 'Sprint Curve', defaultValue: 89 }
    ]
  },
  Hockey: {
    sport: 'Hockey',
    badge: 'Turf Agility & Distribution',
    coach: 'One8 Turf Analyzer',
    academy: 'Standard Hockey Metrics',
    drillExamples: ['360° midfield vision & distribution', 'Drag-flick launch mechanics', 'Circle entry cut & reverse hit'],
    metrics: [
      { label: 'Midfield Distribution & Vision', unit: '/ 100', benchmark: 'Distribution Index', defaultValue: 92 },
      { label: 'Tempo Control & Ball Retention', unit: '/ 100', benchmark: 'Low Unforced Error', defaultValue: 90 },
      { label: 'Drag-Flick Launch Velocity', unit: '/ 100', benchmark: '100+ km/h', defaultValue: 89 },
      { label: '3D Stick Handling Agility', unit: '/ 100', benchmark: 'Precision Control', defaultValue: 91 },
      { label: 'Turf Work Capacity & Stamina', unit: '/ 100', benchmark: 'Full Match Capacity', defaultValue: 93 }
    ]
  },
  Basketball: {
    sport: 'Basketball',
    badge: 'Vertical Leap & Arc Mechanics',
    coach: 'One8 Court Engine',
    academy: 'Standard Basketball Metrics',
    drillExamples: ['Post footwork & rim protection', 'Shooting release arc & wrist mechanics', 'Lane agility sprint & athletic conditioning'],
    metrics: [
      { label: 'Fundamentals & Low-Post Footwork', unit: '/ 100', benchmark: 'Fundamentals Index', defaultValue: 91 },
      { label: 'Athletic Conditioning & Core Fitness', unit: '/ 100', benchmark: 'Fitness Standard', defaultValue: 90 },
      { label: 'Vertical Leap & Reach Height', unit: '/ 100', benchmark: '65+ cm leap', defaultValue: 92 },
      { label: 'Shooting Arc & Release Mechanics', unit: '/ 100', benchmark: '48° optimal arc', defaultValue: 88 },
      { label: 'Rim Protection & Rebound Positioning', unit: '/ 100', benchmark: 'Positioning Index', defaultValue: 91 }
    ]
  },
  Volleyball: {
    sport: 'Volleyball',
    badge: 'Block Reaction & Elevation',
    coach: 'One8 Net Analyzer',
    academy: 'Standard Volleyball Metrics',
    drillExamples: ['Block-defence movement', 'Setting accuracy & first-touch pass', 'Spike jump approach & arm swing'],
    metrics: [
      { label: 'First Pass Precision & Reception', unit: '/ 100', benchmark: 'Pass Accuracy', defaultValue: 91 },
      { label: 'Synchronized Block Reaction', unit: '/ 100', benchmark: 'Block Reflex', defaultValue: 90 },
      { label: 'Spike Jump Elevation & Reach', unit: '/ 100', benchmark: 'Reach Height', defaultValue: 91 },
      { label: 'Spike Velocity & Arm Swing Speed', unit: '/ 100', benchmark: '95+ km/h', defaultValue: 89 },
      { label: 'Court Discipline & Team Coordination', unit: '/ 100', benchmark: 'Team Play Index', defaultValue: 92 }
    ]
  },
  Boxing: {
    sport: 'Boxing',
    badge: 'Kinetic Punch Speed & Reflex',
    coach: 'One8 Combat Engine',
    academy: 'Standard Boxing Metrics',
    drillExamples: ['Heavy bag power punch kinetic chain', 'Slip & roll head movement reaction', 'Footwork pivot & balance test'],
    metrics: [
      { label: 'Punch Speed & Kinetic Delivery', unit: '/ 100', benchmark: 'Hand Velocity', defaultValue: 92 },
      { label: 'Slip & Head Movement Reaction (ms)', unit: '/ 100', benchmark: '< 180ms reaction', defaultValue: 90 },
      { label: 'Core Torque & Punch Impact', unit: '/ 100', benchmark: 'Torque Index', defaultValue: 89 },
      { label: 'Footwork Center-of-Gravity Balance', unit: '/ 100', benchmark: 'Balance Stability', defaultValue: 91 },
      { label: 'Anaerobic Round Capacity', unit: '/ 100', benchmark: 'Continuous Output', defaultValue: 90 }
    ]
  },
  Tennis: {
    sport: 'Tennis',
    badge: 'Serve Velocity & Court Recovery',
    coach: 'One8 Racket Analyzer',
    academy: 'Standard Tennis Metrics',
    drillExamples: ['Flat & kick serve motion', 'Crosscourt topspin forehand depth', 'Split-step lateral court recovery'],
    metrics: [
      { label: 'Serve Velocity & Toss Placement', unit: '/ 100', benchmark: 'Placement Accuracy', defaultValue: 90 },
      { label: 'Topspin RPM & Groundstroke Depth', unit: '/ 100', benchmark: 'Depth Control', defaultValue: 91 },
      { label: 'Lateral Baseline Split-Step Recovery', unit: '/ 100', benchmark: 'Recovery Speed', defaultValue: 89 },
      { label: 'Return of Serve Reaction Time', unit: '/ 100', benchmark: '< 190ms reflex', defaultValue: 91 },
      { label: 'Match Stamina & Consistency', unit: '/ 100', benchmark: 'Multi-set Stamina', defaultValue: 90 }
    ]
  }
};

const ALL_SPORTS_KEYS = Object.keys(ALL_SPORTS_CONFIG);

export default function MobileAIScout({ currentAthlete, athletes = [], onBack }: AIScoutProps) {
  const defaultAthlete: AthleteProfile = {
    id: 'ait-default-profile',
    name: 'Verified Athlete',
    sport: 'Cricket',
    city: 'Mumbai',
    state: 'India',
    age: 18,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop',
    rating: 4.8,
    scoutRating: 92,
    competitiveLevel: 'District',
    height: "5'10\"",
    weight: '70 kg',
    experience: '2 Yrs Grassroots',
    matchesPlayed: 1,
    stats: [
      { label: 'Scout Index', value: '92' },
      { label: 'Playing Level', value: 'District' }
    ],
    consistency: 85,
    technique: 88,
    mentalStrength: 86,
    fitness: 90,
    strengths: ['Grassroots Agility', 'High Speed Reflex'],
    bio: 'Candidate for AIT AI scouting assessment.',
    following: false,
    followers: 1
  };

  const activeAthlete = currentAthlete || defaultAthlete;
  const initialSport = activeAthlete.sport in ALL_SPORTS_CONFIG ? activeAthlete.sport : 'Cricket';
  const [selectedSport, setSelectedSport] = useState<string>(initialSport);
  const [activeTab, setActiveTab] = useState<'ait-scanner' | 'superprofile' | 'physical-test' | 'talent-finder'>('ait-scanner');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);
  const [analysisStep, setAnalysisStep] = useState('');
  const [hasNewAnalysis, setHasNewAnalysis] = useState(false);
  const [scoutScore, setScoutScore] = useState<number>(activeAthlete.scoutRating || 92);

  // Physical test inputs
  const [sprintTime, setSprintTime] = useState('3.95');
  const [verticalJump, setVerticalJump] = useState('62');
  const [reactionMs, setReactionMs] = useState('185');
  const [agilitySec, setAgilitySec] = useState('14.2');
  const [physicalScore, setPhysicalScore] = useState<number | null>(null);

  // Talent Finder State
  const [searchDistrict, setSearchDistrict] = useState('');
  const [filterSport, setFilterSport] = useState('All');
  const [nominatedId, setNominatedId] = useState<string | null>(null);
  const [nominationStatus, setNominationStatus] = useState<string | null>(null);

  // SuperProfile Section state
  const [selectedAthleteLevel, setSelectedAthleteLevel] = useState<string>('All');
  const [superProfileAthleteModal, setSuperProfileAthleteModal] = useState<AthleteProfile | null>(null);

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

  const activeSportConfig = ALL_SPORTS_CONFIG[selectedSport] || ALL_SPORTS_CONFIG['Cricket'];

  const triggerAIAnalysis = (customName?: string) => {
    setIsAnalyzing(true);
    setHasNewAnalysis(false);

    const steps = [
      `Initializing AIT Vision Engine for ${selectedSport}...`,
      'Detecting skeletal joints, hip-shoulder separation, and posture angles...',
      'Measuring acceleration, peak velocity, and release kinetics...',
      `Calibrating against ${activeSportConfig.coach} & ${activeSportConfig.academy} standards...`,
      'Synthesizing Pan-India Grassroots Scout Score and talent recommendations...'
    ];

    let currentStepIdx = 0;
    setAnalysisStep(steps[currentStepIdx]);

    const interval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setAnalysisStep(steps[currentStepIdx]);
      } else {
        clearInterval(interval);
        const newScore = Math.floor(Math.random() * 5) + 93; // 93 to 97
        setScoutScore(newScore);
        setIsAnalyzing(false);
        setHasNewAnalysis(true);
        setUploadedVideo(null);
      }
    }, 900);
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedVideo(file);
      triggerAIAnalysis();
    }
  };

  const calculatePhysicalScore = () => {
    // Formula based on athletic benchmarks
    const s = parseFloat(sprintTime) || 4.0;
    const v = parseFloat(verticalJump) || 55;
    const r = parseFloat(reactionMs) || 200;
    const a = parseFloat(agilitySec) || 15.0;

    let computed = Math.round(
      (4.5 - s) * 20 + (v / 65) * 40 + ((250 - r) / 100) * 20 + ((16.0 - a) / 3) * 20
    );
    if (computed < 70) computed = 74;
    if (computed > 99) computed = 98;

    setPhysicalScore(computed);
  };

  // Filter athletes across every corner of India
  const searchedAthletes = athletes.filter((a) => {
    const matchesSport = filterSport === 'All' || a.sport.toLowerCase() === filterSport.toLowerCase();
    const query = searchDistrict.toLowerCase();
    const matchesQuery =
      !query ||
      a.city.toLowerCase().includes(query) ||
      (a.district && a.district.toLowerCase().includes(query)) ||
      (a.state && a.state.toLowerCase().includes(query)) ||
      a.name.toLowerCase().includes(query);
    return matchesSport && matchesQuery;
  });

  const handleNominateToScout = (athName: string, athId: string) => {
    setNominatedId(athId);
    setTimeout(() => {
      setNominationStatus(`Success! ${athName}'s AIT verified report forwarded to Ranjit Bajaj & Minerva Punjab Talent Cell!`);
      setNominatedId(null);
      setTimeout(() => setNominationStatus(null), 4000);
    }, 800);
  };

  // SVG parameters for circular score ring
  const radius = 55;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (scoutScore / 100) * circumference;

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-5 pb-28 select-none max-w-7xl mx-auto w-full">
      {/* Top AIT Header Banner in Vibrant Cyan Gradient matching Home Quick Action */}
      <div className="bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#164E63] p-6 sm:p-7 rounded-3xl border border-cyan-400/40 shadow-[0_16px_45px_rgba(6,182,212,0.28)] relative overflow-hidden transition-all duration-500 mb-6 group">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-black bg-cyan-300 px-3 py-1 rounded-full border border-cyan-200 inline-flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-black fill-black animate-pulse" />
                AI Talent Scout & Evaluation
              </span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-black/40 text-cyan-200 border border-white/20">
                Any Sport
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm">
              AI Talent Identification (AIT)
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed max-w-2xl">
              Computer-vision drill analysis, kinematic posture detection & grassroots performance benchmarks across all sports.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="p-1.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl flex shrink-0 self-start md:self-auto gap-1 overflow-x-auto max-w-full scrollbar-none shadow-lg">
            <button
              onClick={() => setActiveTab('ait-scanner')}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 ${
                activeTab === 'ait-scanner'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-black shadow-lg shadow-cyan-500/30 border border-cyan-200'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              AIT Scanner
            </button>
            <button
              onClick={() => setActiveTab('superprofile')}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 ${
                activeTab === 'superprofile'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-black shadow-lg shadow-cyan-500/30 border border-cyan-200'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              SuperProfiles
            </button>
            <button
              onClick={() => setActiveTab('physical-test')}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 ${
                activeTab === 'physical-test'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-black shadow-lg shadow-cyan-500/30 border border-cyan-200'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              Biometric Test
            </button>
            <button
              onClick={() => setActiveTab('talent-finder')}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 ${
                activeTab === 'talent-finder'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-black shadow-lg shadow-cyan-500/30 border border-cyan-200'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Talent Radar
            </button>
          </div>
        </div>
      </div>

      {/* SPORT SELECTOR CHIPS FOR ANY SPORT */}
      <div className="mb-5 bg-brand-card/70 border border-brand-border rounded-2xl p-3">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-text-muted flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-brand-primary" />
            Select Any Sport for AIT Evaluation
          </span>
          <span className="text-[10px] text-amber-300 font-bold">
            {selectedSport}: {activeSportConfig.coach} Standard
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {ALL_SPORTS_KEYS.map((sp) => {
            const isSel = selectedSport === sp;
            return (
              <button
                key={sp}
                onClick={() => setSelectedSport(sp)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  isSel
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-700 text-white shadow-md shadow-cyan-500/25 border border-cyan-400'
                    : 'bg-[#0E1526] text-white/70 border border-white/10 hover:text-white hover:border-cyan-400/40'
                }`}
              >
                {sp}
                {isSel && <CheckCircle className="w-3 h-3 text-cyan-200" />}
              </button>
            );
          })}
        </div>
      </div>

      {nominationStatus && (
        <div className="mb-4 bg-emerald-500/15 border border-emerald-500/40 p-3 rounded-xl flex items-center gap-2.5 text-xs text-emerald-300 animate-in fade-in duration-300">
          <UserCheck className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>{nominationStatus}</span>
        </div>
      )}

      {activeTab === 'ait-scanner' && (
        /* TAB 1: AIT VISION DRILL SCANNER (ANY SPORT) */
        <div className="space-y-5">
          {isAnalyzing ? (
            <div className="bg-brand-card rounded-2xl p-6 border border-brand-border text-center flex flex-col items-center justify-center min-h-[360px] space-y-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>

              {/* Holographic scanning circle */}
              <div className="relative">
                <div className="w-28 h-28 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin"></div>
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-amber-400/40 absolute inset-0 m-auto animate-spin" style={{ animationDirection: 'reverse' }}></div>
                <Sparkles className="w-8 h-8 text-amber-300 absolute inset-0 m-auto animate-pulse" />
              </div>

              <div className="relative z-10 max-w-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20 inline-block mb-2">
                  AIT Vision Processing: {selectedSport}
                </span>
                <h3 className="text-base font-black text-white">Analyzing Joint Posture & Kinetics...</h3>
                <p className="text-xs text-blue-300 mt-2 font-mono bg-brand-bg/80 px-3 py-1.5 rounded-lg border border-brand-border inline-block">
                  {analysisStep}
                </p>
              </div>

              <p className="text-[10px] text-text-muted max-w-[320px] relative z-10">
                Benchmarked against {activeSportConfig.coach} & {activeSportConfig.academy} talent index.
              </p>
            </div>
          ) : (
            <>
              {/* Overall AIT Score Card */}
              <div className="bg-[#0E1526] rounded-3xl p-6 border border-cyan-400/30 shadow-[0_12px_36px_rgba(6,182,212,0.2)] flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

                <div className="flex-1 min-w-0 text-center sm:text-left relative z-10">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-cyan-200 bg-cyan-950/70 px-3 py-1 rounded-full border border-cyan-400/40 shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-cyan-300" />
                      AIT Verified Score
                    </span>
                    <span className="text-[10px] font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                      {selectedSport} Talent Rating
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-white mt-2">
                    {activeAthlete?.name || 'Athlete'} ({selectedSport})
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    Calibrated for: <strong className="text-cyan-300">{activeSportConfig.badge}</strong>
                  </p>

                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-3 text-xs text-emerald-400 font-bold">
                    <Zap className="w-4 h-4 fill-emerald-400" />
                    <span>National Grassroots Percentile: {(scoutScore * 1.05 > 99 ? 98.8 : scoutScore * 1.05).toFixed(1)}%</span>
                  </div>
                </div>

                {/* Score Circle Ring */}
                <div className="relative flex items-center justify-center shrink-0">
                  <svg className="w-28 h-28 transform -rotate-90">
                    <circle stroke="#1E293B" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
                    <circle
                      stroke="#06B6D4"
                      fill="transparent"
                      strokeWidth={stroke}
                      strokeDasharray={circumference + ' ' + circumference}
                      style={{ strokeDashoffset }}
                      r={normalizedRadius}
                      cx={radius}
                      cy={radius}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-black font-display text-white">{scoutScore}</span>
                    <span className="text-[8px] text-cyan-300 uppercase tracking-widest font-black">AIT SCORE</span>
                  </div>
                </div>
              </div>

              {hasNewAnalysis && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-2.5 text-xs text-emerald-300">
                  <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
                  <span>
                    New drill evaluated for <b>{selectedSport}</b>! Your AIT Rating is now <b>{scoutScore}</b>, ready for scouting nomination.
                  </span>
                </div>
              )}

              {/* Upload or Demo Drill Action Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Upload Real Video */}
                <div className="bg-[#0E1526] rounded-3xl p-5 border-2 border-dashed border-white/20 hover:border-cyan-400/70 hover:shadow-[0_12px_36px_rgba(6,182,212,0.22)] transition-all text-center flex flex-col items-center justify-center relative cursor-pointer group">
                  <input
                    type="file"
                    id="ait-video-upload"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="w-12 h-12 bg-cyan-500/15 border border-cyan-400/30 rounded-2xl flex items-center justify-center mb-2 group-hover:bg-cyan-500 group-hover:text-black transition-all shadow-md">
                    <UploadCloud className="w-6 h-6 text-cyan-300 group-hover:text-black transition-colors" />
                  </div>
                  <span className="text-xs font-black text-white block">Upload {selectedSport} Drill Clip</span>
                  <p className="text-[10px] text-white/70 mt-0.5">
                    Analyzes joint angles & acceleration for {selectedSport}
                  </p>
                </div>

                {/* Instant Demo Drill Analyzer */}
                <div
                  id="ait-demo-drill"
                  onClick={() => triggerAIAnalysis()}
                  className="bg-gradient-to-br from-[#0E7490]/40 via-[#0E1526] to-[#164E63]/40 rounded-3xl p-5 border border-cyan-400/40 hover:border-cyan-300 hover:shadow-[0_12px_36px_rgba(6,182,212,0.25)] transition-all text-center flex flex-col items-center justify-center cursor-pointer active:scale-95 group"
                >
                  <div className="w-12 h-12 bg-cyan-400/20 border border-cyan-400/30 rounded-2xl flex items-center justify-center mb-2 group-hover:bg-cyan-400 transition-all shadow-md">
                    <Play className="w-5 h-5 text-cyan-200 group-hover:text-black fill-cyan-200 group-hover:fill-black transition-colors" />
                  </div>
                  <span className="text-xs font-black text-cyan-300 block">Run Sample {selectedSport} Drill Scan</span>
                  <p className="text-[10px] text-white/80 mt-0.5">
                    Simulate real-time AIT computer vision model
                  </p>
                </div>
              </div>

              {/* Recommended Drills for Current Sport */}
              <div className="bg-brand-card/80 rounded-2xl p-3.5 border border-brand-border">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted block mb-2">
                  Recommended AIT Drills for {selectedSport}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeSportConfig.drillExamples.map((dr, idx) => (
                    <div key={idx} className="bg-brand-bg/80 border border-brand-border/60 rounded-xl p-2.5 text-[11px] text-text-secondary flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="truncate">{dr}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sport-Specific AI Biomechanical Metrics */}
              <div className="bg-brand-card rounded-2xl p-4 border border-brand-border space-y-4">
                <div className="flex items-center justify-between border-b border-brand-border pb-2.5">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-brand-primary" />
                    <span className="text-xs font-black uppercase tracking-wider text-text-primary">
                      {selectedSport} Biomechanical Parameters
                    </span>
                  </div>
                  <span className="text-[10px] text-text-muted font-mono">{activeSportConfig.academy}</span>
                </div>

                <div className="space-y-3">
                  {activeSportConfig.metrics.map((m, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-text-secondary font-medium">{m.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-emerald-400 font-mono">({m.benchmark})</span>
                          <span className="font-black font-mono text-white">{m.defaultValue} {m.unit}</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-brand-bg rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-1000"
                          style={{ width: `${m.defaultValue}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Forward to Coach Pipeline */}
              <div className="bg-gradient-to-r from-amber-500/10 via-brand-card to-brand-card border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">Direct Scout Pipe for {selectedSport}</h4>
                    <p className="text-[10px] text-text-muted">
                      Evaluated by {activeSportConfig.coach} & National Scouting Pipeline
                    </p>
                  </div>
                </div>

                <button
                  id="btn-forward-report"
                  onClick={() => handleNominateToScout(activeAthlete?.name || 'Athlete', 'current-ath')}
                  disabled={nominatedId === 'current-ath'}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 shrink-0 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  {nominatedId === 'current-ath' ? 'Submitting to Scouts...' : `Submit to ${activeSportConfig.coach}`}
                </button>
              </div>

              {/* ======================================================== */}
              {/* SECTION: ATHLETES SUPERPROFILE (DIRECTLY BEHIND AIT)     */}
              {/* ======================================================== */}
              <div className="mt-8 pt-6 border-t border-brand-border space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                        <Zap className="w-3 h-3 fill-slate-950" />
                        SuperProfile Verified
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-white">
                        Athletes Section • SuperProfiles
                      </h3>
                    </div>
                    <p className="text-xs text-text-muted mt-0.5">
                      Instant Player Level Identification (District, State & National Level), Height, Weight & Match Experience
                    </p>
                  </div>

                  <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20 shrink-0 self-start sm:self-auto font-bold">
                    Player Kitna Khela Hai
                  </span>
                </div>

                {/* Level Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {['All', 'National', 'State', 'District'].map((lvl) => {
                    const isSel = selectedAthleteLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        onClick={() => setSelectedAthleteLevel(lvl)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 border ${
                          isSel
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-md'
                            : 'bg-brand-card text-text-secondary border-brand-border hover:text-white'
                        }`}
                      >
                        <span>{lvl === 'National' ? '🇮🇳' : lvl === 'State' ? '🏛️' : lvl === 'District' ? '📍' : '⚡'}</span>
                        <span>{lvl === 'All' ? 'All Playing Levels' : `${lvl} Level`}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Athlete SuperProfile Cards Grid */}
                {athletes.filter((a) => selectedAthleteLevel === 'All' || a.competitiveLevel === selectedAthleteLevel).length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-8 text-center bg-brand-card rounded-2xl border border-brand-border">
                    <Trophy className="w-8 h-8 text-amber-400/50 mb-2" />
                    <p className="text-sm font-bold text-white">No SuperProfiles recorded yet</p>
                    <p className="text-xs text-text-muted mt-1 max-w-sm">
                      Complete your AIT drill evaluation or biometric test above to create your verified SuperProfile.
                    </p>
                  </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {athletes
                    .filter((a) => selectedAthleteLevel === 'All' || a.competitiveLevel === selectedAthleteLevel)
                    .slice(0, 8)
                    .map((ath) => {
                      const levelStyle = getLevelBadgeStyle(ath.competitiveLevel);
                      const levelIcon = getLevelIcon(ath.competitiveLevel);
                      return (
                        <div
                          key={ath.id}
                          className="bg-brand-card rounded-2xl p-4 border border-brand-border hover:border-amber-400/50 transition-all flex flex-col justify-between space-y-3.5 shadow-md"
                        >
                          <div className="flex items-start gap-3">
                            <div className="relative shrink-0">
                              <img
                                src={ath.avatarUrl}
                                alt={ath.name}
                                className="w-14 h-14 rounded-2xl object-cover border border-brand-border"
                                referrerPolicy="no-referrer"
                              />
                              <span className="absolute -bottom-1 -right-1 bg-brand-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                                {ath.sport.substring(0, 3)}
                              </span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border flex items-center gap-1 ${levelStyle}`}>
                                  <span>{levelIcon}</span>
                                  <span>{ath.competitiveLevel || 'District'} Level</span>
                                </span>
                                <span className="text-[10px] font-mono text-amber-400 font-bold flex items-center gap-0.5">
                                  <Zap className="w-3 h-3 fill-amber-400" />
                                  AIT {ath.scoutRating}
                                </span>
                              </div>

                              <h4 className="text-sm font-black text-text-primary mt-1 truncate">{ath.name}</h4>
                              <p className="text-[11px] text-text-muted truncate flex items-center gap-1 mt-0.5">
                                <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                                {ath.district || ath.city}, {ath.state}
                              </p>
                            </div>
                          </div>

                          {/* 4-Pillar Metric Grid: Height, Weight, Experience, Matches */}
                          <div className="grid grid-cols-4 gap-1.5 bg-brand-bg/80 p-2 rounded-xl border border-brand-border/60 text-center">
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Ruler className="w-2.5 h-2.5" /> Height</span>
                              <span className="text-[10px] font-bold text-white truncate max-w-full">{ath.height || "5'10\""}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Scale className="w-2.5 h-2.5" /> Weight</span>
                              <span className="text-[10px] font-bold text-white truncate max-w-full">{ath.weight || "72 kg"}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> Exp.</span>
                              <span className="text-[10px] font-bold text-emerald-400 truncate max-w-full">{ath.experience || "4 Yrs"}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Trophy className="w-2.5 h-2.5" /> Matches</span>
                              <span className="text-[10px] font-bold text-amber-400">{ath.matchesPlayed || 28}</span>
                            </div>
                          </div>

                          {/* Scout Remark / Badge */}
                          <div className="text-[10px] text-text-muted bg-amber-400/10 px-2.5 py-1.5 rounded-lg border border-amber-400/20 line-clamp-1">
                            <strong className="text-amber-300">Scout Remark:</strong> {ath.aiTalentBadge || "Strong kinetic acceleration & composure"}
                          </div>

                          {/* CTA Row */}
                          <div className="flex items-center justify-between pt-1 border-t border-brand-border/40">
                            <span className="text-[10px] text-text-muted font-medium">
                              Age: <strong className="text-white">{ath.age} yrs</strong>
                            </span>
                            <button
                              onClick={() => setSuperProfileAthleteModal(ath)}
                              className="bg-cyan-500/15 hover:bg-cyan-500 text-cyan-300 hover:text-black border border-cyan-400/30 text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer active:scale-95 shadow-sm"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              View SuperProfile Dossier
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'physical-test' && (
        /* TAB 2: PHYSICAL & BIOMETRIC BENCHMARK TEST */
        <div className="space-y-4">
          <div className="bg-brand-card rounded-2xl p-4 border border-brand-border space-y-3">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-brand-primary" />
              <div>
                <h3 className="text-sm font-black text-white">AIT Raw Biometric & Physical Test</h3>
                <p className="text-[10px] text-text-muted">
                  Input standard physical trials to determine raw athletic suitability across any sport.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-text-secondary flex justify-between">
                  <span>30m Sprint Time (Seconds)</span>
                  <span className="text-[10px] text-text-muted">National sub-junior: 3.85s - 4.1s</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={sprintTime}
                  onChange={(e) => setSprintTime(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs text-white focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-text-secondary flex justify-between">
                  <span>Vertical Leap (Centimeters)</span>
                  <span className="text-[10px] text-text-muted">Academy target: 58 - 70 cm</span>
                </label>
                <input
                  type="number"
                  value={verticalJump}
                  onChange={(e) => setVerticalJump(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs text-white focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-text-secondary flex justify-between">
                  <span>Reaction Time (Milliseconds)</span>
                  <span className="text-[10px] text-text-muted">Pro reflex: 160 - 200 ms</span>
                </label>
                <input
                  type="number"
                  value={reactionMs}
                  onChange={(e) => setReactionMs(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs text-white focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-text-secondary flex justify-between">
                  <span>Illinois Agility Shuttle (Seconds)</span>
                  <span className="text-[10px] text-text-muted">Elite standard: &lt; 14.5s</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={agilitySec}
                  onChange={(e) => setAgilitySec(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs text-white focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                id="btn-calc-physical"
                onClick={calculatePhysicalScore}
                className="flex-1 bg-gradient-to-r from-cyan-600 via-teal-700 to-cyan-800 hover:from-cyan-500 hover:to-teal-600 text-white font-black text-xs py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-cyan-200 text-cyan-200" />
                Compute AIT Biometric Score
              </button>

              <button
                onClick={() => {
                  setSprintTime('3.88');
                  setVerticalJump('66');
                  setReactionMs('175');
                  setAgilitySec('13.9');
                  setPhysicalScore(96);
                }}
                className="px-3 bg-brand-bg hover:bg-brand-border text-text-muted hover:text-white text-xs font-bold rounded-xl border border-brand-border transition-all"
                title="Fill with National Benchmark Data"
              >
                Sample Data
              </button>
            </div>
          </div>

          {physicalScore && (
            <div className="bg-gradient-to-br from-[#0E7490]/40 via-[#0891B2]/20 to-[#0E1526] rounded-3xl p-5 border border-cyan-400/40 shadow-[0_8px_30px_rgba(6,182,212,0.2)] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300">
                    AIT Biometric Index
                  </span>
                  <h4 className="text-xl font-black text-white mt-0.5">{physicalScore} / 100</h4>
                </div>
                <span className="text-xs font-black px-3 py-1 rounded-full bg-cyan-400 text-black border border-cyan-200 shadow-md">
                  {physicalScore >= 90 ? '🏆 National Academy Prospect' : '⚡ State Academy Candidate'}
                </span>
              </div>

              <div className="border-t border-cyan-400/20 pt-3">
                <span className="text-xs font-bold text-white block mb-1.5">Top Matched Sports Based on Biometrics:</span>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-bold px-3 py-1 bg-cyan-500/20 text-cyan-200 rounded-lg border border-cyan-400/30">
                    🏃 Athletics / Sprints (97% Match)
                  </span>
                  <span className="text-xs font-bold px-3 py-1 bg-teal-500/20 text-teal-200 rounded-lg border border-teal-400/30">
                    ⚽ Football Winger / Striker (94% Match)
                  </span>
                  <span className="text-xs font-bold px-3 py-1 bg-sky-500/20 text-sky-200 rounded-lg border border-sky-400/30">
                    🤼 Kabaddi Raider (91% Match)
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'talent-finder' && (
        /* TAB 3: PAN-INDIA TALENT RADAR FROM EVERY CORNER */
        <div className="space-y-4">
          <div className="bg-brand-card rounded-2xl p-4 border border-brand-border space-y-3">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-sm font-black text-white">Find Real Talents Across Every Corner of India</h3>
                <p className="text-[10px] text-text-muted">AIT identification across Tier-2, Tier-3 & Rural Indian Districts</p>
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search district, state, or city (e.g. Malappuram, Imphal, Sundergarh, Sangrur, Rohtak)..."
                value={searchDistrict}
                onChange={(e) => setSearchDistrict(e.target.value)}
                className="w-full h-10 pl-10 pr-4 bg-brand-bg rounded-xl border border-brand-border text-xs text-white placeholder:text-text-muted focus:outline-none focus:border-brand-primary"
              />
            </div>

            {/* Sport Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {['All', ...ALL_SPORTS_KEYS].map((sp) => (
                <button
                  key={sp}
                  onClick={() => setFilterSport(sp)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                    filterSport === sp
                      ? 'bg-amber-400 text-slate-950 font-black'
                      : 'bg-brand-bg text-text-muted border border-brand-border hover:text-white'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-text-muted px-1">
              <span>Found <strong className="text-white">{searchedAthletes.length}</strong> Grassroots Athletes</span>
              <span className="text-[10px] text-blue-400 font-mono">One8Sports Talent Radar</span>
            </div>

            {searchedAthletes.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center bg-brand-card rounded-2xl border border-brand-border">
                <Compass className="w-8 h-8 text-amber-400/50 mb-2" />
                <p className="text-sm font-bold text-white">No athletes on talent radar yet</p>
                <p className="text-xs text-text-muted mt-1 max-w-sm">
                  Run an AIT drill scan above or complete the biometric evaluation to record your scores and appear on the radar.
                </p>
                <button
                  onClick={() => setActiveTab('ait-scanner')}
                  className="mt-3 px-4 py-2 bg-gradient-to-r from-cyan-600 to-teal-700 hover:from-cyan-500 hover:to-teal-600 text-white text-xs font-black rounded-xl shadow-lg shadow-cyan-500/25 transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Launch AIT Scanner
                </button>
              </div>
            ) : (
              searchedAthletes.map((ath) => (
              <div
                key={ath.id}
                className="bg-brand-card rounded-2xl p-4 border border-brand-border hover:border-brand-primary/40 transition-all flex flex-col space-y-3"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={ath.avatarUrl}
                    alt={ath.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-brand-border shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9px] font-black uppercase bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded border border-brand-primary/20">
                        {ath.sport}
                      </span>
                      <span className="text-xs font-black text-amber-400 flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 fill-amber-400" />
                        AIT: {ath.scoutRating}
                      </span>
                    </div>

                    <h4 className="text-sm font-black text-text-primary mt-1 truncate">{ath.name}</h4>

                    <div className="flex items-center gap-1 text-[11px] text-text-muted mt-0.5">
                      <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                      <span className="truncate">{ath.district || ath.city}, {ath.state || 'India'}</span>
                    </div>

                    {ath.aiTalentBadge && (
                      <span className="inline-block mt-1.5 text-[9px] font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        🏆 {ath.aiTalentBadge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Stats Pill Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px] bg-brand-bg/60 p-2 rounded-xl border border-brand-border/40">
                  {ath.stats.map((st, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-text-muted text-[9px]">{st.label}</span>
                      <span className="font-bold text-white truncate">{st.value}</span>
                    </div>
                  ))}
                </div>

                {ath.strengths.length > 0 && (
                  <p className="text-[11px] text-text-muted line-clamp-1 italic">
                    <strong className="text-amber-400 font-semibold">Key Trait:</strong> {ath.strengths[0]}
                  </p>
                )}

                {/* Forward Button */}
                <div className="flex justify-between items-center border-t border-brand-border/60 pt-2.5">
                  <span className="text-[10px] text-text-muted">
                    Age: <strong className="text-white">{ath.age} yrs</strong>
                  </span>
                  <button
                    onClick={() => handleNominateToScout(ath.name, ath.id)}
                    disabled={nominatedId === ath.id}
                    className="bg-gradient-to-r from-cyan-600 to-teal-700 hover:from-cyan-500 hover:to-teal-600 text-white shadow-md shadow-cyan-500/20 border border-cyan-400/40 text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                    {nominatedId === ath.id ? 'Submitting to Network...' : 'Share with Scouting Network'}
                  </button>
                </div>
              </div>
            ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: DEDICATED SUPERPROFILE HUB */}
      {activeTab === 'superprofile' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-amber-500/15 via-brand-card to-blue-500/10 rounded-2xl p-4 border border-amber-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Zap className="w-3 h-3 fill-slate-950" />
                  SuperProfile Verified
                </span>
                <h3 className="text-base font-black text-white">Pan-India SuperProfile Registry</h3>
              </div>
              <p className="text-xs text-text-muted mt-1">
                Instant identification: District, State & National level, height, weight, competitive matches & verified coach reviews.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-400 bg-black/40 px-3 py-1.5 rounded-xl border border-amber-400/30">
              Player Kitna Khela Hai
            </span>
          </div>

          {/* Level Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {['All', 'National', 'State', 'District'].map((lvl) => {
              const isSel = selectedAthleteLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedAthleteLevel(lvl)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 border ${
                    isSel
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-md'
                      : 'bg-brand-card text-text-secondary border-brand-border hover:text-white'
                  }`}
                >
                  <span>{lvl === 'National' ? '🇮🇳' : lvl === 'State' ? '🏛️' : lvl === 'District' ? '📍' : '⚡'}</span>
                  <span>{lvl === 'All' ? 'All Playing Levels' : `${lvl} Level`}</span>
                </button>
              );
            })}
          </div>

          {/* Athlete Cards Grid */}
          {athletes.filter((a) => selectedAthleteLevel === 'All' || a.competitiveLevel === selectedAthleteLevel).length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center bg-brand-card rounded-2xl border border-brand-border">
              <Trophy className="w-8 h-8 text-amber-400/50 mb-2" />
              <p className="text-sm font-bold text-white">No SuperProfiles registered yet</p>
              <p className="text-xs text-text-muted mt-1 max-w-sm">
                Complete your AIT drill evaluation or biometric test to create your verified SuperProfile.
              </p>
              <button
                onClick={() => setActiveTab('ait-scanner')}
                className="mt-3 px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs rounded-xl shadow transition-all active:scale-95"
              >
                Scan Drill & Create SuperProfile
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {athletes
                .filter((a) => selectedAthleteLevel === 'All' || a.competitiveLevel === selectedAthleteLevel)
                .map((ath) => {
                const levelStyle = getLevelBadgeStyle(ath.competitiveLevel);
                const levelIcon = getLevelIcon(ath.competitiveLevel);
                return (
                  <div
                    key={ath.id}
                    className="bg-brand-card rounded-2xl p-4 border border-brand-border hover:border-amber-400/50 transition-all flex flex-col justify-between space-y-3.5 shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative shrink-0">
                        <img
                          src={ath.avatarUrl}
                          alt={ath.name}
                          className="w-14 h-14 rounded-2xl object-cover border border-brand-border"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute -bottom-1 -right-1 bg-brand-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                          {ath.sport.substring(0, 3)}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border flex items-center gap-1 ${levelStyle}`}>
                            <span>{levelIcon}</span>
                            <span>{ath.competitiveLevel || 'District'} Level</span>
                          </span>
                          <span className="text-[10px] font-mono text-amber-400 font-bold flex items-center gap-0.5">
                            <Zap className="w-3 h-3 fill-amber-400" />
                            AIT {ath.scoutRating}
                          </span>
                        </div>

                        <h4 className="text-sm font-black text-text-primary mt-1 truncate">{ath.name}</h4>
                        <p className="text-[11px] text-text-muted truncate flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                          {ath.district || ath.city}, {ath.state}
                        </p>
                      </div>
                    </div>

                    {/* 4-Pillar Metric Grid: Height, Weight, Experience, Matches */}
                    <div className="grid grid-cols-4 gap-1.5 bg-brand-bg/80 p-2 rounded-xl border border-brand-border/60 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Ruler className="w-2.5 h-2.5" /> Height</span>
                        <span className="text-[10px] font-bold text-white truncate max-w-full">{ath.height || "5'10\""}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Scale className="w-2.5 h-2.5" /> Weight</span>
                        <span className="text-[10px] font-bold text-white truncate max-w-full">{ath.weight || "72 kg"}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> Exp.</span>
                        <span className="text-[10px] font-bold text-emerald-400 truncate max-w-full">{ath.experience || "4 Yrs"}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-text-muted flex items-center gap-0.5"><Trophy className="w-2.5 h-2.5" /> Matches</span>
                        <span className="text-[10px] font-bold text-amber-400">{ath.matchesPlayed || 28}</span>
                      </div>
                    </div>

                    {/* Scout Remark / Badge */}
                    <div className="text-[10px] text-text-muted bg-amber-400/10 px-2.5 py-1.5 rounded-lg border border-amber-400/20 line-clamp-1">
                      <strong className="text-amber-300">Scout Remark:</strong> {ath.aiTalentBadge || "Strong kinetic acceleration & composure"}
                    </div>

                    {/* CTA Row */}
                    <div className="flex items-center justify-between pt-1 border-t border-brand-border/40">
                      <span className="text-[10px] text-text-muted font-medium">
                        Age: <strong className="text-white">{ath.age} yrs</strong>
                      </span>
                      <button
                        onClick={() => setSuperProfileAthleteModal(ath)}
                        className="bg-brand-primary/15 hover:bg-brand-primary text-brand-primary hover:text-white border border-brand-primary/30 text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        View SuperProfile Dossier
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* SUPERPROFILE ATHLETE MODAL DRAWER                        */}
      {/* ======================================================== */}
      {superProfileAthleteModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-brand-bg border sm:border-brand-border w-full max-w-2xl max-h-[90vh] sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl animate-slide-up">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-brand-border flex justify-between items-center bg-brand-card">
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-slate-950" />
                  Verified SuperProfile
                </span>
                <span className="text-xs text-text-muted font-mono">Dossier #{superProfileAthleteModal.id}</span>
              </div>
              <button
                onClick={() => setSuperProfileAthleteModal(null)}
                className="w-8 h-8 rounded-full bg-brand-border flex items-center justify-center text-white hover:bg-brand-primary/20 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              
              {/* Header Profile Box */}
              <div className="flex items-start gap-4 bg-brand-card p-4 rounded-2xl border border-brand-border">
                <img
                  src={superProfileAthleteModal.avatarUrl}
                  alt={superProfileAthleteModal.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-brand-primary shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md border flex items-center gap-1 ${getLevelBadgeStyle(superProfileAthleteModal.competitiveLevel)}`}>
                      <span>{getLevelIcon(superProfileAthleteModal.competitiveLevel)}</span>
                      <span>{superProfileAthleteModal.competitiveLevel || 'District'} Level</span>
                    </span>
                    <span className="text-[10px] font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded">
                      {superProfileAthleteModal.sport}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white">{superProfileAthleteModal.name}</h3>
                  <p className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    {superProfileAthleteModal.district || superProfileAthleteModal.city}, {superProfileAthleteModal.state}
                  </p>
                </div>
              </div>

              {/* 4 Pillars of SuperProfile */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-brand-card p-3 rounded-xl border border-brand-border text-center">
                  <span className="text-[10px] text-text-muted flex items-center justify-center gap-1"><Ruler className="w-3 h-3 text-brand-primary" /> Height</span>
                  <span className="text-sm font-black text-white mt-1 block">{superProfileAthleteModal.height || "5'10\" (178 cm)"}</span>
                </div>
                <div className="bg-brand-card p-3 rounded-xl border border-brand-border text-center">
                  <span className="text-[10px] text-text-muted flex items-center justify-center gap-1"><Scale className="w-3 h-3 text-brand-primary" /> Weight</span>
                  <span className="text-sm font-black text-white mt-1 block">{superProfileAthleteModal.weight || "72 kg"}</span>
                </div>
                <div className="bg-brand-card p-3 rounded-xl border border-brand-border text-center">
                  <span className="text-[10px] text-text-muted flex items-center justify-center gap-1"><Clock className="w-3 h-3 text-brand-primary" /> Experience</span>
                  <span className="text-sm font-black text-emerald-400 mt-1 block">{superProfileAthleteModal.experience || "5 Yrs Competitive"}</span>
                </div>
                <div className="bg-brand-card p-3 rounded-xl border border-brand-border text-center">
                  <span className="text-[10px] text-text-muted flex items-center justify-center gap-1"><Trophy className="w-3 h-3 text-brand-primary" /> Matches</span>
                  <span className="text-sm font-black text-amber-400 mt-1 block">{superProfileAthleteModal.matchesPlayed || 32} Matches</span>
                </div>
              </div>

              {/* Career Progression Strip: "Player Kitna Khela Hai" */}
              <div className="bg-brand-card p-4 rounded-2xl border border-brand-border space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-text-primary uppercase tracking-wide">
                    Career Progression ("Player Kitna Khela Hai")
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">AIT Verified Track</span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className={`p-2 rounded-xl border ${superProfileAthleteModal.competitiveLevel ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-brand-bg border-brand-border text-text-muted'}`}>
                    <span className="text-base block">📍</span>
                    <span className="text-[10px] font-bold block mt-1">District</span>
                    <span className="text-[8px] text-emerald-400 font-mono">✓ Verified</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${superProfileAthleteModal.competitiveLevel === 'State' || superProfileAthleteModal.competitiveLevel === 'National' || superProfileAthleteModal.competitiveLevel === 'International' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-brand-bg border-brand-border text-text-muted'}`}>
                    <span className="text-base block">🏛️</span>
                    <span className="text-[10px] font-bold block mt-1">State</span>
                    <span className="text-[8px] font-mono">{superProfileAthleteModal.competitiveLevel === 'District' ? 'Next Stage' : '✓ Verified'}</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${superProfileAthleteModal.competitiveLevel === 'National' || superProfileAthleteModal.competitiveLevel === 'International' ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-brand-bg border-brand-border text-text-muted'}`}>
                    <span className="text-base block">🇮🇳</span>
                    <span className="text-[10px] font-bold block mt-1">National</span>
                    <span className="text-[8px] font-mono">{superProfileAthleteModal.competitiveLevel === 'National' ? '⭐ Active' : 'Pipeline'}</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${superProfileAthleteModal.competitiveLevel === 'International' ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'bg-brand-bg border-brand-border text-text-muted'}`}>
                    <span className="text-base block">🌍</span>
                    <span className="text-[10px] font-bold block mt-1">International</span>
                    <span className="text-[8px] font-mono">Elite Camp</span>
                  </div>
                </div>
              </div>

              {/* Scout Remarks & Action */}
              <div className="bg-brand-card p-4 rounded-2xl border border-brand-border space-y-2">
                <span className="text-xs font-black text-text-primary uppercase tracking-wide block">
                  Scout Analysis & Key Strengths
                </span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {superProfileAthleteModal.aiTalentBadge ? `Recognized as ${superProfileAthleteModal.aiTalentBadge}. ` : ''}
                  Proven high kinetic efficiency, low unforced mistake ratio, and elite tactical composure under match pressure.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => {
                    handleNominateToScout(superProfileAthleteModal.name, superProfileAthleteModal.id);
                    setSuperProfileAthleteModal(null);
                  }}
                  className="flex-1 h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Forward to Ranjit Bajaj & Minerva Punjab
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
