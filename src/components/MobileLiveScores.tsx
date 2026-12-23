import React, { useState, useEffect, useRef } from 'react';
import { MatchScore, SportType } from '../types';
import {
  Calendar,
  ChevronRight,
  X,
  Sparkles,
  MapPin,
  Play,
  Plus,
  Trophy,
  Flame,
  Radio,
  Clock,
  Shield,
  Activity,
  CheckCircle2,
  Users
} from 'lucide-react';

interface LiveScoresProps {
  matches: MatchScore[];
  onAddMatch?: (match: MatchScore) => void;
}

// 7 SPORTS LIVE THEMES MATCHING QUICK ACTION BUTTON GRADIENT COLORS & GLOWS
interface SportTheme {
  id: string;
  name: string;
  emoji: string;
  gradient: string;
  border: string;
  glow: string;
  accentText: string;
  accentBg: string;
  tabActive: string;
  tabHover: string;
  headerTitle: string;
  headerDesc: string;
  cardGradient: string;
}

const LIVE_SPORT_THEMES: Record<string, SportTheme> = {
  All: {
    id: 'All',
    name: 'All Sports',
    emoji: '⚡',
    gradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A]',
    border: 'border-red-500/40 hover:border-red-300',
    glow: 'shadow-[0_16px_45px_rgba(239,68,68,0.32)]',
    accentText: 'text-rose-300',
    accentBg: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
    tabActive: 'bg-gradient-to-r from-red-600 via-rose-700 to-red-900 text-white border-red-400 shadow-[0_6px_20px_rgba(239,68,68,0.45)] ring-2 ring-red-400/40',
    tabHover: 'hover:border-rose-400 hover:text-rose-300 hover:shadow-[0_0_15px_rgba(244,63,94,0.35)]',
    headerTitle: 'Grassroots Live Matches & Fixtures',
    headerDesc: 'Real-time scores, ball-by-ball updates, and grassroots league matches across all 7 Indian sports.',
    cardGradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A]'
  },
  Cricket: {
    id: 'Cricket',
    name: 'Cricket',
    emoji: '🏏',
    gradient: 'bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622]',
    border: 'border-emerald-400/40 hover:border-emerald-300',
    glow: 'shadow-[0_16px_45px_rgba(16,185,129,0.32)]',
    accentText: 'text-emerald-300',
    accentBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    tabActive: 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white border-emerald-400 shadow-[0_6px_20px_rgba(16,185,129,0.45)] ring-2 ring-emerald-400/40',
    tabHover: 'hover:border-emerald-400 hover:text-emerald-300 hover:shadow-[0_0_16px_rgba(16,185,129,0.4)]',
    headerTitle: 'Live Cricket Matches (T20 & Grassroots)',
    headerDesc: 'Live overs, wickets, boundaries, and run-rates across local turfs, box leagues, and district cups.',
    cardGradient: 'bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622]'
  },
  Football: {
    id: 'Football',
    name: 'Football',
    emoji: '⚽',
    gradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A]',
    border: 'border-red-500/40 hover:border-red-300',
    glow: 'shadow-[0_16px_45px_rgba(239,68,68,0.32)]',
    accentText: 'text-rose-300',
    accentBg: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
    tabActive: 'bg-gradient-to-r from-red-600 via-rose-700 to-red-900 text-white border-red-400 shadow-[0_6px_20px_rgba(239,68,68,0.45)] ring-2 ring-red-400/40',
    tabHover: 'hover:border-rose-400 hover:text-rose-300 hover:shadow-[0_0_16px_rgba(244,63,94,0.4)]',
    headerTitle: 'Live Football Fixtures (5v5, 7v7 & 11s)',
    headerDesc: 'Real-time goals, halves, penalties, and team stats from regional state cups and city turf shootouts.',
    cardGradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A]'
  },
  Hockey: {
    id: 'Hockey',
    name: 'Hockey',
    emoji: '🏑',
    gradient: 'bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554]',
    border: 'border-blue-400/40 hover:border-blue-300',
    glow: 'shadow-[0_16px_45px_rgba(37,99,235,0.32)]',
    accentText: 'text-blue-300',
    accentBg: 'bg-blue-500/20 text-blue-200 border-blue-400/30',
    tabActive: 'bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#172554] text-white border-blue-400 shadow-[0_6px_20px_rgba(37,99,235,0.45)] ring-2 ring-blue-400/40',
    tabHover: 'hover:border-blue-400 hover:text-blue-300 hover:shadow-[0_0_16px_rgba(37,99,235,0.4)]',
    headerTitle: 'Live Field & AstroTurf Hockey',
    headerDesc: 'Quarter-by-quarter scorelines, penalty corners, and shootouts across grassroots state academies.',
    cardGradient: 'bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554]'
  },
  Badminton: {
    id: 'Badminton',
    name: 'Badminton',
    emoji: '🏸',
    gradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
    border: 'border-purple-400/40 hover:border-purple-300',
    glow: 'shadow-[0_16px_45px_rgba(168,85,247,0.32)]',
    accentText: 'text-purple-300',
    accentBg: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
    tabActive: 'bg-gradient-to-r from-purple-600 via-indigo-700 to-purple-900 text-white border-purple-400 shadow-[0_6px_20px_rgba(168,85,247,0.45)] ring-2 ring-purple-400/40',
    tabHover: 'hover:border-purple-400 hover:text-purple-300 hover:shadow-[0_0_16px_rgba(168,85,247,0.4)]',
    headerTitle: 'Live Badminton Singles & Doubles',
    headerDesc: 'Live set scores, rally points, and game match points from regional indoor badminton courts.',
    cardGradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]'
  },
  Kabaddi: {
    id: 'Kabaddi',
    name: 'Kabaddi',
    emoji: '🤼',
    gradient: 'bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03]',
    border: 'border-amber-400/50 hover:border-amber-300',
    glow: 'shadow-[0_16px_45px_rgba(245,158,11,0.32)]',
    accentText: 'text-amber-300',
    accentBg: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
    tabActive: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-[0_6px_20px_rgba(245,158,11,0.45)] ring-2 ring-amber-400/40',
    tabHover: 'hover:border-amber-400 hover:text-amber-300 hover:shadow-[0_0_16px_rgba(245,158,11,0.4)]',
    headerTitle: 'Live Kabaddi Mat & Mud Dangals',
    headerDesc: 'Raid points, tackle super-tackles, all-outs, and bonus line action from grassroots Indian kabaddi circuits.',
    cardGradient: 'bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03]'
  },
  Basketball: {
    id: 'Basketball',
    name: 'Basketball',
    emoji: '🏀',
    gradient: 'bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#164E63]',
    border: 'border-cyan-400/40 hover:border-cyan-300',
    glow: 'shadow-[0_16px_45px_rgba(6,182,212,0.32)]',
    accentText: 'text-cyan-300',
    accentBg: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',
    tabActive: 'bg-gradient-to-r from-cyan-600 via-teal-700 to-cyan-900 text-white border-cyan-400 shadow-[0_6px_20px_rgba(6,182,212,0.45)] ring-2 ring-cyan-400/40',
    tabHover: 'hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(6,182,212,0.4)]',
    headerTitle: 'Live Basketball (3x3 & Full Court)',
    headerDesc: 'Quarter points, three-pointers, fast-breaks, and foul trackings from district basketball championships.',
    cardGradient: 'bg-gradient-to-br from-[#0E7490] via-[#0891B2] to-[#164E63]'
  },
  Volleyball: {
    id: 'Volleyball',
    name: 'Volleyball',
    emoji: '🏐',
    gradient: 'bg-gradient-to-br from-[#831843] via-[#9D174D] to-[#500724]',
    border: 'border-pink-400/40 hover:border-pink-300',
    glow: 'shadow-[0_16px_45px_rgba(236,72,153,0.32)]',
    accentText: 'text-pink-300',
    accentBg: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
    tabActive: 'bg-gradient-to-r from-pink-600 via-rose-700 to-pink-900 text-white border-pink-400 shadow-[0_6px_20px_rgba(236,72,153,0.45)] ring-2 ring-pink-400/40',
    tabHover: 'hover:border-pink-400 hover:text-pink-300 hover:shadow-[0_0_16px_rgba(236,72,153,0.4)]',
    headerTitle: 'Live Volleyball Court Fixtures',
    headerDesc: 'Set scores, spikes, aces, and block counts from inter-district and grassroots club championships.',
    cardGradient: 'bg-gradient-to-br from-[#831843] via-[#9D174D] to-[#500724]'
  }
};

const ALL_7_SPORTS = ['All', 'Cricket', 'Football', 'Hockey', 'Badminton', 'Kabaddi', 'Basketball', 'Volleyball'] as const;

export default function MobileLiveScores({ matches, onAddMatch }: LiveScoresProps) {
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const [selectedMatch, setSelectedMatch] = useState<MatchScore | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to top smoothly whenever switching between any of the 7 sports
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedSport]);

  // New match form state
  const [formSport, setFormSport] = useState<SportType>('Cricket');
  const [teamAName, setTeamAName] = useState('');
  const [teamAScore, setTeamAScore] = useState('');
  const [teamBName, setTeamBName] = useState('');
  const [teamBScore, setTeamBScore] = useState('');
  const [matchStatus, setMatchStatus] = useState<'live' | 'upcoming' | 'completed'>('live');
  const [matchVenue, setMatchVenue] = useState('');
  const [matchRound, setMatchRound] = useState('League Match');

  const currentTheme = LIVE_SPORT_THEMES[selectedSport] || LIVE_SPORT_THEMES.All;

  // Filter matches purely based on actual real data (never fake matches)
  const filteredMatches = matches.filter((m) => {
    return selectedSport === 'All' || m.sport === selectedSport;
  });

  const liveMatchesCount = filteredMatches.filter((m) => m.status === 'live').length;
  const hasLiveMatches = filteredMatches.length > 0;

  const handleCreateMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamAName.trim() || !teamBName.trim()) return;

    const defaultLogos: Record<string, string> = {
      Cricket: '🏏',
      Football: '⚽',
      Hockey: '🏑',
      Badminton: '🏸',
      Kabaddi: '🤼',
      Basketball: '🏀',
      Volleyball: '🏐'
    };

    const newMatch: MatchScore = {
      id: `mat-${Date.now()}`,
      sport: formSport,
      teamA: {
        name: teamAName.trim(),
        score: teamAScore.trim() || '0',
        logo: defaultLogos[formSport] || '🏆'
      },
      teamB: {
        name: teamBName.trim(),
        score: teamBScore.trim() || '0',
        logo: defaultLogos[formSport] || '🛡️'
      },
      status: matchStatus,
      time: matchStatus === 'live' ? 'Live Now' : matchStatus === 'upcoming' ? 'Scheduled' : 'Full Time',
      venue: matchVenue.trim() || 'Grassroots Sports Complex',
      roundOrGroup: matchRound.trim() || 'Official Fixture',
      ballByBall: [
        {
          event: matchStatus === 'live' ? 'Live Play' : 'Scheduled Event',
          detail: `Fixture started between ${teamAName.trim()} and ${teamBName.trim()} in ${matchVenue.trim() || 'Local Arena'}.`
        }
      ],
      stats: [
        { label: 'Current Score', teamA: teamAScore || '0', teamB: teamBScore || '0' }
      ]
    };

    if (onAddMatch) {
      onAddMatch(newMatch);
    }

    setTeamAName('');
    setTeamAScore('');
    setTeamBName('');
    setTeamBScore('');
    setMatchVenue('');
    setShowAddModal(false);
    setToastNotice(`Live match "${newMatch.teamA.name} vs ${newMatch.teamB.name}" started successfully!`);
    setTimeout(() => setToastNotice(null), 3500);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto overflow-x-hidden w-full max-w-full min-w-0 select-none transition-colors duration-500 touch-pan-y"
      style={{
        width: '100%',
        maxWidth: '100%',
        overflowX: 'hidden',
        boxSizing: 'border-box',
        WebkitOverflowScrolling: 'touch',
        overscrollBehaviorX: 'none'
      }}
    >
      <div
        className="w-full max-w-full sm:max-w-7xl mx-auto flex flex-col min-w-0 px-3.5 sm:px-6 md:px-8 py-4 pb-32"
        style={{
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box'
        }}
      >
        {/* Toast Notice */}
        {toastNotice && (
          <div className="mb-4 p-3.5 bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-between shadow-xl backdrop-blur-md animate-in fade-in w-full max-w-full min-w-0 box-border">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">{toastNotice}</span>
            </div>
            <button onClick={() => setToastNotice(null)} className="text-emerald-400 hover:text-white text-xs shrink-0 cursor-pointer ml-2">
              ✕
            </button>
          </div>
        )}

        {/* DYNAMIC HEADER BANNER (Responsive width, auto-height, zero clipping/cropping on any of the 7 sports) */}
        <div
          id="pan-india-live-banner"
          className={`p-5 sm:p-7 rounded-3xl border relative transition-all duration-300 mb-6 group w-full max-w-full min-w-0 box-border ${currentTheme.gradient} ${currentTheme.border} ${currentTheme.glow}`}
          style={{
            height: 'auto',
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box'
          }}
        >
          {/* Subtle ambient light reflection contained safely within rounded card */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full min-w-0">
            <div className="min-w-0 w-full sm:w-auto flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-white bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm shrink-0">
                  <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
                  {selectedSport === 'All' ? 'Pan-India Live Radar' : `${selectedSport} Score Center`}
                </span>
                <span className="text-[10px] sm:text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-md shrink-0">
                  7 Sports Available
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mt-2 drop-shadow-sm flex items-center gap-2.5 flex-wrap leading-tight">
                <span className="text-2xl sm:text-3xl shrink-0">{currentTheme.emoji}</span>
                <span className="break-words">{currentTheme.headerTitle}</span>
              </h2>

              <p className="text-xs sm:text-sm text-white/95 mt-2 leading-relaxed max-w-2xl font-normal break-words">
                {currentTheme.headerDesc}
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0 mt-2 sm:mt-0">
              <button
                type="button"
                id="btn-start-live-match"
                onClick={() => {
                  if (selectedSport !== 'All') {
                    setFormSport(selectedSport as SportType);
                  }
                  setShowAddModal(true);
                }}
                className="px-4 py-2.5 bg-white text-slate-950 hover:bg-slate-100 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4 text-slate-950 shrink-0" /> Start Live Match
              </button>
            </div>
          </div>
        </div>

        {/* 7 SPORTS TABS SELECTOR (Full-card gradients, responsive wrapping with zero half-cut cropping) */}
        <div className="mb-6 space-y-2.5 w-full max-w-full min-w-0 box-border">
          <div className="flex justify-between items-center px-1 w-full min-w-0">
            <span className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-1.5 truncate">
              <Flame className="w-4 h-4 text-rose-500 animate-pulse shrink-0" />
              All 7 Indian Sports
            </span>
            <span className="text-[10px] text-white/70 font-mono shrink-0 ml-2">
              {hasLiveMatches ? `${filteredMatches.length} Matches Logged` : '0 Live Fixtures'}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 w-full max-w-full min-w-0 box-border"
          >
          {ALL_7_SPORTS.map((sportKey) => {
            const isSelected = selectedSport === sportKey;
            const theme = LIVE_SPORT_THEMES[sportKey];

            return (
              <button
                key={sportKey}
                id={`tab-live-sport-${sportKey.toLowerCase()}`}
                onClick={() => setSelectedSport(sportKey)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 border ${
                  isSelected
                    ? theme.tabActive
                    : `bg-[#0E1526] text-white/80 border-white/10 ${theme.tabHover}`
                }`}
                aria-pressed={isSelected}
              >
                <span className="text-sm shrink-0">{theme.emoji}</span>
                <span>{theme.name}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping ml-0.5 shrink-0"></span>}
              </button>
            );
          })}
          </div>
        </div>

        {/* STATUS BANNER BASED ON ACTUAL REAL DATA */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            {hasLiveMatches ? (
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-xs sm:text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  Live Matches Available
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    {filteredMatches.length} Recorded
                  </span>
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/40"></span>
                <span className="text-xs sm:text-sm font-black text-white/80 uppercase tracking-wider">
                  No Live Matches Available
                </span>
              </div>
            )}
          </div>

          <span className="text-[10px] text-white/50 font-mono">
            Authentic Fixtures Only (No Fake Data)
          </span>
        </div>

        {/* MATCH CARDS LIST OR FULL-CARD GRADIENT EMPTY STATE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {!hasLiveMatches ? (
            /* EMPTY STATE CARD IN FULL-CARD GRADIENT MATCHING QUICK ACTION COLORS */
            <div
              className={`col-span-full relative rounded-3xl p-7 sm:p-10 border text-center flex flex-col items-center justify-center transition-all duration-500 shadow-2xl group ${currentTheme.cardGradient} ${currentTheme.border} ${currentTheme.glow}`}
              style={{
                height: 'auto',
                minHeight: '260px',
                width: '100%',
                maxWidth: '100%',
                boxSizing: 'border-box'
              }}
            >
              {/* Ambient light glow in top corner with isolated overflow containment */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
              </div>

              {/* Icon Circle */}
              <div className="w-16 h-16 rounded-3xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-3.5 shadow-inner backdrop-blur-sm relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <span className="text-3xl">{currentTheme.emoji}</span>
              </div>

              {/* Title: Exactly 'No Live Matches Available' based on actual data */}
              <h3 className="text-lg sm:text-xl font-black text-white relative z-10 drop-shadow-sm">
                No Live Matches Available
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-white/90 mt-1.5 max-w-md relative z-10 leading-relaxed font-medium">
                There are currently no live fixtures recorded for{' '}
                <strong className="text-white font-black underline underline-offset-2">
                  {selectedSport === 'All' ? 'any sport' : selectedSport}
                </strong>
                . You can start and score a real grassroots match right now to appear on the live scores ticker.
              </p>

              {/* Action Button */}
              <button
                type="button"
                id="btn-empty-start-match"
                onClick={() => {
                  if (selectedSport !== 'All') {
                    setFormSport(selectedSport as SportType);
                  }
                  setShowAddModal(true);
                }}
                className="mt-5 px-6 py-3 bg-white text-slate-950 hover:bg-slate-100 font-black rounded-2xl text-xs sm:text-sm shadow-2xl transition-all active:scale-95 flex items-center gap-2 cursor-pointer relative z-10"
              >
                <Plus className="w-4 h-4" /> Start Real {selectedSport !== 'All' ? selectedSport : ''} Match
              </button>
            </div>
          ) : (
          /* ACTUAL LIVE & RECORDED MATCH CARDS WITH FULL-CARD SPORT GRADIENTS */
          filteredMatches.map((match) => {
            const matchSportTheme = LIVE_SPORT_THEMES[match.sport] || currentTheme;

            return (
              <div
                key={match.id}
                id={`match-card-live-${match.id}`}
                onClick={() => setSelectedMatch(match)}
                className={`relative overflow-hidden rounded-3xl p-5 sm:p-6 border text-white transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] cursor-pointer shadow-xl group flex flex-col justify-between ${matchSportTheme.cardGradient} ${matchSportTheme.border} ${matchSportTheme.glow}`}
              >
                {/* Glowing ambient light in top corner */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

                <div className="relative z-10 space-y-4">
                  {/* Card Header */}
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 border border-white/30 backdrop-blur-md flex items-center gap-1.5 shadow-sm">
                        <span>{matchSportTheme.emoji}</span>
                        <span>{match.sport}</span>
                      </span>
                      <span className="text-[10px] text-white/80 font-mono truncate max-w-[120px]">
                        {match.roundOrGroup}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md shadow-sm ${
                        match.status === 'live'
                          ? 'bg-white text-rose-950 font-black'
                          : 'bg-black/40 text-white/90 border border-white/20'
                      }`}
                    >
                      {match.status === 'live' && (
                        <span className="w-2 h-2 bg-rose-600 rounded-full animate-pulse"></span>
                      )}
                      <span>{match.status}</span>
                    </span>
                  </div>

                  {/* Scoreboard Display */}
                  <div className="bg-black/35 backdrop-blur-md p-4 rounded-2xl border border-white/15 space-y-3">
                    {/* Team A */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
                          {match.teamA.logo}
                        </span>
                        <span className="text-sm sm:text-base font-black text-white truncate drop-shadow-sm leading-tight">
                          {match.teamA.name}
                        </span>
                      </div>
                      <span className="text-lg sm:text-xl font-black font-mono tracking-tight text-white shrink-0 drop-shadow-sm">
                        {match.teamA.score}
                      </span>
                    </div>

                    <div className="border-t border-white/10"></div>

                    {/* Team B */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
                          {match.teamB.logo}
                        </span>
                        <span className="text-sm sm:text-base font-black text-white truncate drop-shadow-sm leading-tight">
                          {match.teamB.name}
                        </span>
                      </div>
                      <span className="text-lg sm:text-xl font-black font-mono tracking-tight text-white shrink-0 drop-shadow-sm">
                        {match.teamB.score}
                      </span>
                    </div>
                  </div>

                  {/* Venue and Time */}
                  <div className="flex items-center justify-between text-xs text-white/90 pt-1">
                    <span className="flex items-center gap-1.5 truncate max-w-[200px]">
                      <MapPin className="w-3.5 h-3.5 text-white/80 shrink-0" />
                      <span className="truncate">{match.venue}</span>
                    </span>
                    <span className="font-mono bg-black/40 px-2.5 py-1 rounded-xl text-[11px] font-bold border border-white/15 shrink-0 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-white/70" />
                      {match.time}
                    </span>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="relative z-10 pt-3.5 mt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-[11px] text-white/80 font-medium">Tap for Live Timeline</span>
                  <span className="px-3 py-1.5 bg-white text-slate-950 rounded-xl text-xs font-black shadow-md flex items-center gap-1 group-hover:scale-105 transition-transform">
                    <span>Scorecard</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CREATE REAL MATCH MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateMatch}
            className="bg-[#0E1526] border border-white/20 rounded-3xl p-6 max-w-md w-full space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-black text-white">Start Real Match / Fixture</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                  Sport (Select from 7 Sports) *
                </label>
                <select
                  value={formSport}
                  onChange={(e) => setFormSport(e.target.value as SportType)}
                  className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-red-400 cursor-pointer"
                >
                  {ALL_7_SPORTS.filter((s) => s !== 'All').map((s) => (
                    <option key={s} value={s}>
                      {LIVE_SPORT_THEMES[s]?.emoji} {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Team / Side A *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai Blasters"
                    value={teamAName}
                    onChange={(e) => setTeamAName(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Score A
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 142/3 or 3"
                    value={teamAScore}
                    onChange={(e) => setTeamAScore(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Team / Side B *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pune Titans"
                    value={teamBName}
                    onChange={(e) => setTeamBName(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Score B
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 138/8 or 1"
                    value={teamBScore}
                    onChange={(e) => setTeamBScore(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Match Status
                  </label>
                  <select
                    value={matchStatus}
                    onChange={(e) => setMatchStatus(e.target.value as any)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-red-400 cursor-pointer"
                  >
                    <option value="live">🔴 Live in Progress</option>
                    <option value="upcoming">📅 Upcoming / Scheduled</option>
                    <option value="completed">🏆 Completed / Full Time</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Round / Fixture Stage
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Quarterfinal / League"
                    value={matchRound}
                    onChange={(e) => setMatchRound(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                  Ground / Venue Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Shivaji Park Ground, Mumbai"
                  value={matchVenue}
                  onChange={(e) => setMatchVenue(e.target.value)}
                  className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-red-400"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-gradient-to-r from-red-600 via-rose-700 to-red-900 hover:from-red-500 hover:to-rose-600 text-white font-black rounded-xl text-xs shadow-lg shadow-red-500/30 cursor-pointer active:scale-95 transition-all"
              >
                Publish Live Match
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MATCH DETAIL SCORECARD MODAL */}
      {selectedMatch && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0E1526] border border-white/20 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-md">
                  {selectedMatch.sport}
                </span>
                <span className="text-xs text-white/70 font-mono">{selectedMatch.roundOrGroup}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Scoreboard Card in Sport Gradient */}
            <div
              className={`p-5 rounded-2xl border text-center shadow-xl ${
                LIVE_SPORT_THEMES[selectedMatch.sport]?.cardGradient || LIVE_SPORT_THEMES.All.cardGradient
              } border-white/20`}
            >
              <div className="flex items-center justify-around">
                <div className="space-y-1 text-center">
                  <span className="text-3xl block">{selectedMatch.teamA.logo}</span>
                  <h3 className="font-black text-sm text-white">{selectedMatch.teamA.name}</h3>
                  <span className="text-xl sm:text-2xl font-black font-mono text-white drop-shadow-sm">
                    {selectedMatch.teamA.score}
                  </span>
                </div>

                <div className="text-center font-black text-xs text-white/60 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                  VS
                </div>

                <div className="space-y-1 text-center">
                  <span className="text-3xl block">{selectedMatch.teamB.logo}</span>
                  <h3 className="font-black text-sm text-white">{selectedMatch.teamB.name}</h3>
                  <span className="text-xl sm:text-2xl font-black font-mono text-white drop-shadow-sm">
                    {selectedMatch.teamB.score}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white/90">
                <span className="flex items-center gap-1 truncate max-w-[220px]">
                  <MapPin className="w-3.5 h-3.5 text-white/80" /> {selectedMatch.venue}
                </span>
                <span className="font-mono bg-black/40 px-2.5 py-1 rounded-xl text-[10px] font-bold border border-white/20">
                  {selectedMatch.time}
                </span>
              </div>
            </div>

            {/* Live Commentary or Timeline */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400" /> Match Timeline & Score Updates
              </h4>
              <div className="space-y-2 bg-[#080D18] p-3 rounded-2xl border border-white/10">
                {selectedMatch.ballByBall && selectedMatch.ballByBall.length > 0 ? (
                  selectedMatch.ballByBall.map((bb, idx) => (
                    <div key={idx} className="p-2.5 bg-white/5 rounded-xl border border-white/10 text-xs">
                      <span className="text-[10px] font-mono text-emerald-300 font-bold block">{bb.event}</span>
                      <p className="text-white/90 mt-0.5">{bb.detail}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-white/60 text-center py-2">
                    Official live score updates in progress. Live timeline verified by match umpire.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="w-full py-2.5 bg-white text-slate-950 font-black text-xs rounded-xl hover:bg-slate-100 transition-all cursor-pointer shadow-md"
              >
                Close Scorecard
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
