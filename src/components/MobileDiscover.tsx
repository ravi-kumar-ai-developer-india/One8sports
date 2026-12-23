import React, { useState, useMemo, useRef, useEffect } from 'react';
import { AthleteProfile, SportType, PlayingLevel, Tournament } from '../types';
import {
  Search,
  SlidersHorizontal,
  Star,
  MapPin,
  Award,
  Check,
  Sparkles,
  Zap,
  ShieldCheck,
  Ruler,
  Scale,
  Clock,
  Trophy,
  X,
  ExternalLink,
  Plus,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Flame,
  Target,
  Compass,
  Users,
  BadgeCheck,
  Globe,
  ArrowRight
} from 'lucide-react';

interface MobileDiscoverProps {
  athletes: AthleteProfile[];
  tournaments?: Tournament[];
  onFollowAthlete: (id: string) => void;
  onSelectAthlete: (athlete: AthleteProfile) => void;
  onAddAthlete?: (athlete: AthleteProfile) => void;
  onNavigateToTournaments?: () => void;
}

// 7 VIBRANT COLOR PALETTES FOR SPORTS CHIPS (Matching Profile Section & User Request)
interface SportThemeConfig {
  id: string;
  name: string;
  emoji: string;
  category: 'olympic' | 'traditional' | 'grassroots';
  origin?: string;
  colorName: 'green' | 'red' | 'yellow' | 'purple' | 'navy' | 'cyan' | 'pink';
  idleClass: string;
  hoverClass: string;
  activeClass: string;
  accentBadge: string;
}

const SPORT_THEMES: Record<string, SportThemeConfig> = {
  All: {
    id: 'All',
    name: 'All Sports',
    emoji: '⚡',
    category: 'grassroots',
    colorName: 'navy',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-blue-400 hover:text-blue-300 hover:shadow-[0_0_16px_rgba(37,99,235,0.4)]',
    activeClass: 'bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#172554] text-white border-blue-400 shadow-[0_6px_20px_rgba(37,99,235,0.45)] ring-2 ring-blue-400/40',
    accentBadge: 'text-blue-300 bg-blue-500/20 border-blue-400/30'
  },
  Cricket: {
    id: 'Cricket',
    name: 'Cricket',
    emoji: '🏏',
    category: 'grassroots',
    origin: 'Pan-India / All Districts',
    colorName: 'green',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-emerald-400 hover:text-emerald-300 hover:shadow-[0_0_16px_rgba(16,185,129,0.45)]',
    activeClass: 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white border-emerald-400 shadow-[0_6px_20px_rgba(16,185,129,0.45)] ring-2 ring-emerald-400/40',
    accentBadge: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30'
  },
  Football: {
    id: 'Football',
    name: 'Football',
    emoji: '⚽',
    category: 'grassroots',
    origin: 'Kerala, Bengal, Goa, North-East',
    colorName: 'red',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-rose-400 hover:text-rose-300 hover:shadow-[0_0_16px_rgba(244,63,94,0.45)]',
    activeClass: 'bg-gradient-to-r from-red-600 via-rose-700 to-red-900 text-white border-red-400 shadow-[0_6px_20px_rgba(239,68,68,0.45)] ring-2 ring-red-400/40',
    accentBadge: 'text-rose-300 bg-rose-500/20 border-rose-400/30'
  },
  Kabaddi: {
    id: 'Kabaddi',
    name: 'Kabaddi',
    emoji: '🤼',
    category: 'traditional',
    origin: 'Haryana, Maharashtra, Tamil Nadu, Punjab',
    colorName: 'yellow',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-amber-400 hover:text-amber-300 hover:shadow-[0_0_16px_rgba(245,158,11,0.45)]',
    activeClass: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-[0_6px_20px_rgba(245,158,11,0.45)] ring-2 ring-amber-400/40',
    accentBadge: 'text-amber-300 bg-amber-500/20 border-amber-400/30'
  },
  'Kho-Kho': {
    id: 'Kho-Kho',
    name: 'Kho-Kho',
    emoji: '🏃',
    category: 'traditional',
    origin: 'State Sport of Maharashtra & Pan-India',
    colorName: 'purple',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-purple-400 hover:text-purple-300 hover:shadow-[0_0_16px_rgba(168,85,247,0.45)]',
    activeClass: 'bg-gradient-to-r from-purple-600 via-indigo-700 to-purple-900 text-white border-purple-400 shadow-[0_6px_20px_rgba(168,85,247,0.45)] ring-2 ring-purple-400/40',
    accentBadge: 'text-purple-300 bg-purple-500/20 border-purple-400/30'
  },
  Hockey: {
    id: 'Hockey',
    name: 'Hockey',
    emoji: '🏑',
    category: 'olympic',
    origin: 'Odisha, Punjab, Jharkhand, Haryana',
    colorName: 'navy',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-blue-400 hover:text-blue-300 hover:shadow-[0_0_16px_rgba(37,99,235,0.45)]',
    activeClass: 'bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#172554] text-white border-blue-400 shadow-[0_6px_20px_rgba(37,99,235,0.45)] ring-2 ring-blue-400/40',
    accentBadge: 'text-blue-300 bg-blue-500/20 border-blue-400/30'
  },
  Badminton: {
    id: 'Badminton',
    name: 'Badminton',
    emoji: '🏸',
    category: 'olympic',
    origin: 'Telangana, Karnataka, Maharashtra',
    colorName: 'purple',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-purple-400 hover:text-purple-300 hover:shadow-[0_0_16px_rgba(168,85,247,0.45)]',
    activeClass: 'bg-gradient-to-r from-purple-600 via-indigo-700 to-purple-900 text-white border-purple-400 shadow-[0_6px_20px_rgba(168,85,247,0.45)] ring-2 ring-purple-400/40',
    accentBadge: 'text-purple-300 bg-purple-500/20 border-purple-400/30'
  },
  Wrestling: {
    id: 'Wrestling',
    name: 'Wrestling (Kushti)',
    emoji: '🤼‍♂️',
    category: 'traditional',
    origin: 'Haryana, Maharashtra (Kolhapur), Punjab',
    colorName: 'yellow',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-amber-400 hover:text-amber-300 hover:shadow-[0_0_16px_rgba(245,158,11,0.45)]',
    activeClass: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-[0_6px_20px_rgba(245,158,11,0.45)] ring-2 ring-amber-400/40',
    accentBadge: 'text-amber-300 bg-amber-500/20 border-amber-400/30'
  },
  Mallakhamb: {
    id: 'Mallakhamb',
    name: 'Mallakhamb',
    emoji: '🤸',
    category: 'traditional',
    origin: 'State Sport of Madhya Pradesh & Maharashtra',
    colorName: 'cyan',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(6,182,212,0.45)]',
    activeClass: 'bg-gradient-to-r from-cyan-600 via-teal-700 to-cyan-900 text-white border-cyan-400 shadow-[0_6px_20px_rgba(6,182,212,0.45)] ring-2 ring-cyan-400/40',
    accentBadge: 'text-cyan-300 bg-cyan-500/20 border-cyan-400/30'
  },
  Kalaripayattu: {
    id: 'Kalaripayattu',
    name: 'Kalaripayattu',
    emoji: '⚔️',
    category: 'traditional',
    origin: 'State Martial Sport of Kerala',
    colorName: 'pink',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-pink-400 hover:text-pink-300 hover:shadow-[0_0_16px_rgba(236,72,153,0.45)]',
    activeClass: 'bg-gradient-to-r from-pink-600 via-rose-700 to-pink-900 text-white border-pink-400 shadow-[0_6px_20px_rgba(236,72,153,0.45)] ring-2 ring-pink-400/40',
    accentBadge: 'text-pink-300 bg-pink-500/20 border-pink-400/30'
  },
  Athletics: {
    id: 'Athletics',
    name: 'Athletics',
    emoji: '🏃‍♂️',
    category: 'olympic',
    origin: 'Haryana, Kerala, Punjab, Tamil Nadu',
    colorName: 'navy',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-blue-400 hover:text-blue-300 hover:shadow-[0_0_16px_rgba(37,99,235,0.45)]',
    activeClass: 'bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#172554] text-white border-blue-400 shadow-[0_6px_20px_rgba(37,99,235,0.45)] ring-2 ring-blue-400/40',
    accentBadge: 'text-blue-300 bg-blue-500/20 border-blue-400/30'
  },
  Basketball: {
    id: 'Basketball',
    name: 'Basketball',
    emoji: '🏀',
    category: 'olympic',
    origin: 'Punjab, Tamil Nadu, Kerala, Delhi',
    colorName: 'cyan',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(6,182,212,0.45)]',
    activeClass: 'bg-gradient-to-r from-cyan-600 via-teal-700 to-cyan-900 text-white border-cyan-400 shadow-[0_6px_20px_rgba(6,182,212,0.45)] ring-2 ring-cyan-400/40',
    accentBadge: 'text-cyan-300 bg-cyan-500/20 border-cyan-400/30'
  },
  Volleyball: {
    id: 'Volleyball',
    name: 'Volleyball',
    emoji: '🏐',
    category: 'olympic',
    origin: 'Kerala, Tamil Nadu, Haryana, Karnataka',
    colorName: 'pink',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-pink-400 hover:text-pink-300 hover:shadow-[0_0_16px_rgba(236,72,153,0.45)]',
    activeClass: 'bg-gradient-to-r from-pink-600 via-rose-700 to-pink-900 text-white border-pink-400 shadow-[0_6px_20px_rgba(236,72,153,0.45)] ring-2 ring-pink-400/40',
    accentBadge: 'text-pink-300 bg-pink-500/20 border-pink-400/30'
  },
  Boxing: {
    id: 'Boxing',
    name: 'Boxing',
    emoji: '🥊',
    category: 'olympic',
    origin: 'Haryana (Bhiwani), Manipur, Assam',
    colorName: 'red',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-rose-400 hover:text-rose-300 hover:shadow-[0_0_16px_rgba(244,63,94,0.45)]',
    activeClass: 'bg-gradient-to-r from-red-600 via-rose-700 to-red-900 text-white border-red-400 shadow-[0_6px_20px_rgba(239,68,68,0.45)] ring-2 ring-red-400/40',
    accentBadge: 'text-rose-300 bg-rose-500/20 border-rose-400/30'
  },
  Archery: {
    id: 'Archery',
    name: 'Archery (Tirandazi)',
    emoji: '🏹',
    category: 'traditional',
    origin: 'Jharkhand, Assam, Manipur, Rajasthan',
    colorName: 'cyan',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(6,182,212,0.45)]',
    activeClass: 'bg-gradient-to-r from-cyan-600 via-teal-700 to-cyan-900 text-white border-cyan-400 shadow-[0_6px_20px_rgba(6,182,212,0.45)] ring-2 ring-cyan-400/40',
    accentBadge: 'text-cyan-300 bg-cyan-500/20 border-cyan-400/30'
  },
  Silambam: {
    id: 'Silambam',
    name: 'Silambam',
    emoji: '🦯',
    category: 'traditional',
    origin: 'State Martial Art of Tamil Nadu',
    colorName: 'green',
    idleClass: 'bg-[#0E1526] text-white/80 border-white/10',
    hoverClass: 'hover:border-emerald-400 hover:text-emerald-300 hover:shadow-[0_0_16px_rgba(16,185,129,0.45)]',
    activeClass: 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white border-emerald-400 shadow-[0_6px_20px_rgba(16,185,129,0.45)] ring-2 ring-emerald-400/40',
    accentBadge: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30'
  }
};

// CURATED REGIONAL TOURNAMENTS (Connects seamlessly with platform search)
interface RegionalTournament {
  id: string;
  title: string;
  sport: string;
  level: PlayingLevel;
  city: string;
  state: string;
  prizePool: string;
  entryFee: string;
  dates: string;
  teamsCount: string;
  venue: string;
  badge: string;
}

const REGIONAL_TOURNAMENTS_DIRECTORY: RegionalTournament[] = [
  {
    id: 'reg-tour-1',
    title: 'Mumbai Grassroots Premier Cup 2026',
    sport: 'Cricket',
    level: 'District',
    city: 'Mumbai',
    state: 'Maharashtra',
    prizePool: '₹2,50,000',
    entryFee: '₹1,500',
    dates: 'Nov 12 - Nov 18',
    teamsCount: '16 Teams',
    venue: 'Shivaji Park Sports Complex',
    badge: 'District Grassroots'
  },
  {
    id: 'reg-tour-2',
    title: 'Malappuram Monsoon Football Super League',
    sport: 'Football',
    level: 'State',
    city: 'Malappuram',
    state: 'Kerala',
    prizePool: '₹3,50,000',
    entryFee: '₹2,000',
    dates: 'Nov 20 - Nov 28',
    teamsCount: '24 Teams',
    venue: 'Manjeri Payyanad Stadium',
    badge: 'State Championship'
  },
  {
    id: 'reg-tour-3',
    title: 'Sangrur Gold Cup Rural Kabaddi Dangal',
    sport: 'Kabaddi',
    level: 'National',
    city: 'Sangrur',
    state: 'Punjab',
    prizePool: '₹5,00,000',
    entryFee: '₹2,500',
    dates: 'Dec 05 - Dec 10',
    teamsCount: '32 Teams',
    venue: 'War Heroes Memorial Ground',
    badge: 'National Circuit'
  },
  {
    id: 'reg-tour-4',
    title: 'Pune Zonal Inter-District Kho-Kho Trophy',
    sport: 'Kho-Kho',
    level: 'District',
    city: 'Pune',
    state: 'Maharashtra',
    prizePool: '₹1,20,000',
    entryFee: '₹1,000',
    dates: 'Nov 25 - Nov 29',
    teamsCount: '16 Teams',
    venue: 'Balewadi Sports Complex',
    badge: 'District Grassroots'
  },
  {
    id: 'reg-tour-5',
    title: 'Sundergarh Tribal Youth Hockey Cup',
    sport: 'Hockey',
    level: 'State',
    city: 'Sundergarh',
    state: 'Odisha',
    prizePool: '₹4,00,000',
    entryFee: '₹1,800',
    dates: 'Dec 12 - Dec 18',
    teamsCount: '20 Teams',
    venue: 'Birsa Munda International AstroTurf',
    badge: 'State Championship'
  },
  {
    id: 'reg-tour-6',
    title: 'Haryana Kesari National Wrestling Trials',
    sport: 'Wrestling',
    level: 'National',
    city: 'Rohtak',
    state: 'Haryana',
    prizePool: '₹7,50,000',
    entryFee: '₹3,000',
    dates: 'Jan 02 - Jan 08',
    teamsCount: '48 Trialists',
    venue: 'Chhotu Ram Wrestling Stadium',
    badge: 'National Circuit'
  },
  {
    id: 'reg-tour-7',
    title: 'Bengaluru Youth Badminton Grand Prix',
    sport: 'Badminton',
    level: 'District',
    city: 'Bengaluru',
    state: 'Karnataka',
    prizePool: '₹1,80,000',
    entryFee: '₹1,200',
    dates: 'Nov 15 - Nov 19',
    teamsCount: '64 Singles',
    venue: 'Kanteerava Indoor Stadium',
    badge: 'District Grassroots'
  },
  {
    id: 'reg-tour-8',
    title: 'All-India National Mallakhamb Invitational',
    sport: 'Mallakhamb',
    level: 'National',
    city: 'Ujjain',
    state: 'Madhya Pradesh',
    prizePool: '₹3,00,000',
    entryFee: 'Free Entry',
    dates: 'Dec 22 - Dec 26',
    teamsCount: '28 Squads',
    venue: 'Mahakal Sports Complex',
    badge: 'National Circuit'
  }
];

// PRE-SEEDED AUTHENTIC TALENT ROSTER (District = Green, State = Golden Yellow, National = Red)
const FALLBACK_GRASSROOTS_ATHLETES: AthleteProfile[] = [
  {
    id: 'ath-roster-1',
    name: 'Aryan Sharma',
    sport: 'Cricket',
    city: 'Mumbai',
    district: 'Mumbai Suburban',
    state: 'Maharashtra',
    age: 18,
    competitiveLevel: 'District',
    scoutRating: 91,
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop',
    height: "5'11\"",
    weight: '72 kg',
    experience: '3 Yrs Grassroots',
    matchesPlayed: 14,
    skills: { speed: 88, stamina: 90, ballControl: 87, passing: 84, shooting: 89 },
    strengths: ['Grassroots In-swing', 'Powerplay Strike Rate', 'Agile Boundary Catching'],
    consistency: 88,
    technique: 92,
    mentalStrength: 86,
    fitness: 90,
    followers: 42,
    following: false,
    stats: [
      { label: 'Scout Index', value: '91.4' },
      { label: 'Tier', value: 'District' },
      { label: 'Matches', value: '14' },
      { label: 'Batting Avg', value: '44.8' }
    ],
    bio: 'Opening batsman and verified district captain. Logged top strike rate in MCA Suburban Grassroots Cup.'
  },
  {
    id: 'ath-roster-2',
    name: 'Faizan K. V.',
    sport: 'Football',
    city: 'Malappuram',
    district: 'Malappuram',
    state: 'Kerala',
    age: 19,
    competitiveLevel: 'State',
    scoutRating: 94,
    rating: 4.8,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop',
    height: "5'9\"",
    weight: '67 kg',
    experience: '4 Yrs Academy',
    matchesPlayed: 28,
    skills: { speed: 94, stamina: 92, ballControl: 93, passing: 89, shooting: 91 },
    strengths: ['Explosive Burst Pace', 'Left-Wing Dribble Penetration', '1v1 High Conversion'],
    consistency: 91,
    technique: 94,
    mentalStrength: 89,
    fitness: 93,
    followers: 128,
    following: false,
    stats: [
      { label: 'Scout Index', value: '94.2' },
      { label: 'Tier', value: 'State' },
      { label: 'Matches', value: '28' },
      { label: 'Goals', value: '19' }
    ],
    bio: 'Pacey left-winger registered in Kerala State Championship. Former Minerva Punjab trialist.'
  },
  {
    id: 'ath-roster-3',
    name: 'Gurpreet Singh',
    sport: 'Kabaddi',
    city: 'Sangrur',
    district: 'Sangrur',
    state: 'Punjab',
    age: 21,
    competitiveLevel: 'National',
    scoutRating: 96,
    rating: 5.0,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop',
    height: "6'2\"",
    weight: '84 kg',
    experience: '6 Yrs Circuit',
    matchesPlayed: 45,
    skills: { speed: 92, stamina: 96, ballControl: 85, passing: 80, shooting: 95 },
    strengths: ['Chain Tackle Anchor', 'Super Raid Multi-Point Turn', 'Mat Physical Dominance'],
    consistency: 95,
    technique: 96,
    mentalStrength: 97,
    fitness: 98,
    followers: 340,
    following: false,
    stats: [
      { label: 'Scout Index', value: '96.8' },
      { label: 'Tier', value: 'National' },
      { label: 'Matches', value: '45' },
      { label: 'Tackle Pts', value: '112' }
    ],
    bio: 'Right corner defender selected for National Senior Championship camp. Unbeaten in 2025 rural dangal series.'
  },
  {
    id: 'ath-roster-4',
    name: 'Tanvi Deshmukh',
    sport: 'Kho-Kho',
    city: 'Pune',
    district: 'Pune',
    state: 'Maharashtra',
    age: 17,
    competitiveLevel: 'District',
    scoutRating: 89,
    rating: 4.7,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop',
    height: "5'4\"",
    weight: '52 kg',
    experience: '3 Yrs Grassroots',
    matchesPlayed: 18,
    skills: { speed: 93, stamina: 91, ballControl: 86, passing: 82, shooting: 85 },
    strengths: ['Pole Dive Recovery', 'Zig-Zag Dodging Defense', 'Sub-4s Turn Kinematics'],
    consistency: 89,
    technique: 91,
    mentalStrength: 88,
    fitness: 92,
    followers: 65,
    following: false,
    stats: [
      { label: 'Scout Index', value: '89.5' },
      { label: 'Tier', value: 'District' },
      { label: 'Matches', value: '18' },
      { label: 'Defender Secs', value: '210s' }
    ],
    bio: 'Best defender award winner in Pune Zonal Junior Kho-Kho Trophy. State squad candidate.'
  },
  {
    id: 'ath-roster-5',
    name: 'Ananya Reddy',
    sport: 'Badminton',
    city: 'Hyderabad',
    district: 'Hyderabad',
    state: 'Telangana',
    age: 18,
    competitiveLevel: 'State',
    scoutRating: 93,
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop',
    height: "5'7\"",
    weight: '58 kg',
    experience: '5 Yrs Academy',
    matchesPlayed: 32,
    skills: { speed: 91, stamina: 92, ballControl: 95, passing: 90, shooting: 94 },
    strengths: ['Steep Jump Smash', 'Backhand Cross-Court Drops', 'Lightning Net Reflexes'],
    consistency: 93,
    technique: 95,
    mentalStrength: 92,
    fitness: 91,
    followers: 185,
    following: false,
    stats: [
      { label: 'Scout Index', value: '93.6' },
      { label: 'Tier', value: 'State' },
      { label: 'Matches', value: '32' },
      { label: 'Win Ratio', value: '82%' }
    ],
    bio: 'State ranking top-4 singles player. Trained at Gachibowli High Performance Badminton Centre.'
  },
  {
    id: 'ath-roster-6',
    name: 'Vikas Dahiya',
    sport: 'Wrestling',
    city: 'Rohtak',
    district: 'Rohtak',
    state: 'Haryana',
    age: 20,
    competitiveLevel: 'National',
    scoutRating: 97,
    rating: 5.0,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop',
    height: "5'10\"",
    weight: '74 kg',
    experience: '7 Yrs Akhada',
    matchesPlayed: 52,
    skills: { speed: 90, stamina: 98, ballControl: 88, passing: 85, shooting: 96 },
    strengths: ['Double-Leg Taketurns', 'Mat Center Pressure', 'Endurance Round-3 Finish'],
    consistency: 96,
    technique: 97,
    mentalStrength: 99,
    fitness: 99,
    followers: 410,
    following: false,
    stats: [
      { label: 'Scout Index', value: '97.2' },
      { label: 'Tier', value: 'National' },
      { label: 'Matches', value: '52' },
      { label: 'Gold Medals', value: '6' }
    ],
    bio: 'National junior freestyle 74kg gold medalist. Verified athlete under Target Olympic Podium Scheme grassroots cell.'
  }
];

export default function MobileDiscover({
  athletes,
  tournaments = [],
  onFollowAthlete,
  onSelectAthlete,
  onAddAthlete,
  onNavigateToTournaments
}: MobileDiscoverProps) {
  // Main Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [activeViewTab, setActiveViewTab] = useState<'all' | 'athletes' | 'tournaments' | 'state-sports'>('all');

  // Autocomplete dropdown state
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Modal and toast states
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New athlete form states
  const [name, setName] = useState('');
  const [sport, setSport] = useState<SportType>('Cricket');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [age, setAge] = useState('18');
  const [level, setLevel] = useState<PlayingLevel>('District');
  const [height, setHeight] = useState("5'10\"");
  const [weight, setWeight] = useState('68 kg');
  const [experience, setExperience] = useState('3 Yrs Grassroots');
  const [achievements, setAchievements] = useState('');

  // Close autocomplete on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Combine real registered athletes with pre-seeded grassroots athletes cleanly (avoiding ID duplicates)
  const allAthletes = useMemo(() => {
    const existingIds = new Set(athletes.map((a) => a.id));
    const cleanFallbacks = FALLBACK_GRASSROOTS_ATHLETES.filter((f) => !existingIds.has(f.id));
    return [...athletes, ...cleanFallbacks];
  }, [athletes]);

  // Combine platform tournaments with regional directory
  const allTournaments = useMemo(() => {
    const platformTours = tournaments.map((t) => ({
      id: t.id,
      title: t.title,
      sport: t.sport as string,
      level: 'District' as PlayingLevel,
      city: t.city,
      state: t.state || 'India',
      prizePool: t.prizePool,
      entryFee: t.entryFee ? `₹${t.entryFee}` : 'Free',
      dates: `${t.startDate} - ${t.endDate}`,
      teamsCount: `${t.registeredTeamsCount}/${t.maxTeams} Teams`,
      venue: t.venueName || `${t.city} Sports Complex`,
      badge: 'Grassroots Cup'
    }));

    const existingIds = new Set(platformTours.map((p) => p.id));
    const cleanDirectory = REGIONAL_TOURNAMENTS_DIRECTORY.filter((d) => !existingIds.has(d.id));
    return [...platformTours, ...cleanDirectory];
  }, [tournaments]);

  // AUTOCOMPLETE SUGGESTIONS BUILDER
  const autocompleteSuggestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return [
        { label: 'Cricket', type: 'sport', category: 'Popular Grassroots', icon: '🏏' },
        { label: 'Football', type: 'sport', category: 'Popular Grassroots', icon: '⚽' },
        { label: 'Kabaddi', type: 'sport', category: 'Traditional Indian', icon: '🤼' },
        { label: 'Kho-Kho', type: 'sport', category: 'State Sport (Maharashtra)', icon: '🏃' },
        { label: 'Wrestling (Kushti)', type: 'sport', category: 'Haryana & Punjab Dangal', icon: '🤼‍♂️' },
        { label: 'Mallakhamb', type: 'sport', category: 'Traditional Gymnastic Sport', icon: '🤸' },
        { label: 'Mumbai Grassroots Premier Cup', type: 'tournament', category: 'Regional Cup', icon: '🏆' },
        { label: 'Sangrur Gold Cup Rural Kabaddi', type: 'tournament', category: 'Punjab Dangal', icon: '🏆' }
      ];
    }

    const suggestions: { label: string; type: 'sport' | 'tournament' | 'athlete' | 'location'; category: string; icon: string }[] = [];

    // 1. Matching sports & state-level sports
    Object.values(SPORT_THEMES).forEach((sp) => {
      if (sp.id !== 'All' && (sp.name.toLowerCase().includes(query) || (sp.origin && sp.origin.toLowerCase().includes(query)))) {
        suggestions.push({
          label: sp.name,
          type: 'sport',
          category: sp.origin ? `State Sport: ${sp.origin}` : 'Sports Category',
          icon: sp.emoji
        });
      }
    });

    // 2. Matching regional tournaments
    allTournaments.forEach((tour) => {
      if (
        tour.title.toLowerCase().includes(query) ||
        tour.city.toLowerCase().includes(query) ||
        tour.state.toLowerCase().includes(query) ||
        tour.sport.toLowerCase().includes(query)
      ) {
        suggestions.push({
          label: tour.title,
          type: 'tournament',
          category: `${tour.sport} • ${tour.city}, ${tour.state}`,
          icon: '🏆'
        });
      }
    });

    // 3. Matching athletes
    allAthletes.forEach((ath) => {
      if (
        ath.name.toLowerCase().includes(query) ||
        (ath.city && ath.city.toLowerCase().includes(query)) ||
        (ath.district && ath.district.toLowerCase().includes(query))
      ) {
        suggestions.push({
          label: ath.name,
          type: 'athlete',
          category: `${ath.competitiveLevel || 'District'} Tier • ${ath.sport} (${ath.city})`,
          icon: ath.competitiveLevel === 'National' ? '🇮🇳' : ath.competitiveLevel === 'State' ? '🏛️' : '📍'
        });
      }
    });

    // Deduplicate suggestions by label
    const seen = new Set<string>();
    return suggestions.filter((s) => {
      if (seen.has(s.label.toLowerCase())) return false;
      seen.add(s.label.toLowerCase());
      return true;
    }).slice(0, 8);
  }, [searchQuery, allTournaments, allAthletes]);

  // FILTERED ATHLETES LIST
  const filteredAthletes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allAthletes.filter((a) => {
      const matchesSearch =
        !query ||
        a.name.toLowerCase().includes(query) ||
        a.sport.toLowerCase().includes(query) ||
        a.city.toLowerCase().includes(query) ||
        (a.district && a.district.toLowerCase().includes(query)) ||
        (a.state && a.state.toLowerCase().includes(query)) ||
        (a.competitiveLevel && a.competitiveLevel.toLowerCase().includes(query));

      const matchesSport = selectedSport === 'All' || a.sport.toLowerCase() === selectedSport.toLowerCase() || (selectedSport === 'Wrestling' && a.sport.includes('Wrestling'));
      const matchesLevel = selectedLevel === 'All' || a.competitiveLevel === selectedLevel;
      const matchesRegion = selectedRegion === 'All' || a.city === selectedRegion || a.state === selectedRegion || a.district === selectedRegion;

      return matchesSearch && matchesSport && matchesLevel && matchesRegion;
    });
  }, [allAthletes, searchQuery, selectedSport, selectedLevel, selectedRegion]);

  // FILTERED TOURNAMENTS LIST
  const filteredTournaments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allTournaments.filter((t) => {
      const matchesSearch =
        !query ||
        t.title.toLowerCase().includes(query) ||
        t.sport.toLowerCase().includes(query) ||
        t.city.toLowerCase().includes(query) ||
        t.state.toLowerCase().includes(query) ||
        t.venue.toLowerCase().includes(query);

      const matchesSport = selectedSport === 'All' || t.sport.toLowerCase() === selectedSport.toLowerCase();
      const matchesLevel = selectedLevel === 'All' || t.level === selectedLevel;
      const matchesRegion = selectedRegion === 'All' || t.city === selectedRegion || t.state === selectedRegion;

      return matchesSearch && matchesSport && matchesLevel && matchesRegion;
    });
  }, [allTournaments, searchQuery, selectedSport, selectedLevel, selectedRegion]);

  // THREE-COLOR CARD STYLES MATCHING ATHLETE PROFILE SECTION
  // District Level = Green Gradient
  // State Level = Golden-Yellow Gradient
  // National Level = Vibrant Red Gradient
  const getTalentCardTheme = (lvl?: PlayingLevel) => {
    switch (lvl) {
      case 'National':
        return {
          name: 'National Level',
          icon: '🇮🇳',
          cardGradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#B91C1C] to-[#450A0A]',
          border: 'border-red-400/40 hover:border-red-300',
          glow: 'shadow-[0_12px_36px_rgba(239,68,68,0.28)] hover:shadow-[0_18px_45px_rgba(239,68,68,0.48)]',
          badgeStyle: 'bg-white/20 text-white border-white/30 backdrop-blur-md',
          statsBg: 'bg-black/35 border-red-400/30',
          dossierBtn: 'bg-white text-rose-950 hover:bg-rose-50 shadow-lg',
          accentText: 'text-rose-300',
          followBtnActive: 'bg-white/20 border-white/40 text-white',
          followBtnIdle: 'bg-black/40 hover:bg-black/60 border-white/20 text-white/90'
        };
      case 'State':
        return {
          name: 'State Level',
          icon: '🏛️',
          cardGradient: 'bg-gradient-to-br from-[#78350F] via-[#B45309] to-[#451A03]',
          border: 'border-amber-400/40 hover:border-amber-300',
          glow: 'shadow-[0_12px_36px_rgba(245,158,11,0.28)] hover:shadow-[0_18px_45px_rgba(245,158,11,0.48)]',
          badgeStyle: 'bg-amber-400 text-slate-950 font-black border-amber-300 backdrop-blur-md shadow-md',
          statsBg: 'bg-black/35 border-amber-400/30',
          dossierBtn: 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-black shadow-lg',
          accentText: 'text-amber-300',
          followBtnActive: 'bg-white/20 border-white/40 text-white',
          followBtnIdle: 'bg-black/40 hover:bg-black/60 border-white/20 text-white/90'
        };
      case 'International':
        return {
          name: 'International / Elite',
          icon: '🌍',
          cardGradient: 'bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#172554]',
          border: 'border-blue-400/40 hover:border-blue-300',
          glow: 'shadow-[0_12px_36px_rgba(37,99,235,0.28)] hover:shadow-[0_18px_45px_rgba(37,99,235,0.48)]',
          badgeStyle: 'bg-white/20 text-white border-white/30 backdrop-blur-md',
          statsBg: 'bg-black/35 border-blue-400/30',
          dossierBtn: 'bg-white text-blue-950 hover:bg-blue-50 shadow-lg',
          accentText: 'text-blue-300',
          followBtnActive: 'bg-white/20 border-white/40 text-white',
          followBtnIdle: 'bg-black/40 hover:bg-black/60 border-white/20 text-white/90'
        };
      case 'District':
      default:
        return {
          name: 'District Level',
          icon: '📍',
          cardGradient: 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22]',
          border: 'border-emerald-400/40 hover:border-emerald-300',
          glow: 'shadow-[0_12px_36px_rgba(16,185,129,0.28)] hover:shadow-[0_18px_45px_rgba(16,185,129,0.48)]',
          badgeStyle: 'bg-white/20 text-white border-white/30 backdrop-blur-md',
          statsBg: 'bg-black/35 border-emerald-400/30',
          dossierBtn: 'bg-white text-emerald-950 hover:bg-emerald-50 shadow-lg',
          accentText: 'text-emerald-300',
          followBtnActive: 'bg-white/20 border-white/40 text-white',
          followBtnIdle: 'bg-black/40 hover:bg-black/60 border-white/20 text-white/90'
        };
    }
  };

  const handleCreateAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) return;

    const newAth: AthleteProfile = {
      id: `ath-${Date.now()}`,
      name: name.trim(),
      sport,
      city: city.trim(),
      state: state.trim() || 'Maharashtra',
      district: city.trim(),
      age: parseInt(age) || 18,
      skillLevel: level === 'National' ? 'Pro' : level === 'State' ? 'Advanced' : 'Intermediate',
      scoutRating: level === 'National' ? 95 : level === 'State' ? 92 : 88,
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop',
      height,
      weight,
      experience,
      competitiveLevel: level,
      levelBadge: `${level === 'National' ? '🇮🇳' : level === 'State' ? '🏛️' : '📍'} ${level} Level Verified`,
      matchesPlayed: 14,
      superProfile: {
        height,
        weight,
        experience,
        competitiveLevel: level,
        levelBadge: `${level} Level Verified`,
        matchesPlayed: 14,
        district: city.trim(),
        state: state.trim() || city.trim(),
        achievementsSummary: achievements.trim() || `Verified ${level} athlete registered on One8Sports.`,
        verifiedBadge: true
      },
      stats: [
        { label: 'Scout Index', value: level === 'National' ? '95.2' : level === 'State' ? '92.4' : '88.6' },
        { label: 'Playing Level', value: level },
        { label: 'Matches', value: '14' },
        { label: 'Rating', value: '4.9' }
      ],
      skills: { speed: 88, stamina: 88, ballControl: 87, passing: 85, shooting: 88 },
      strengths: ['High kinematic agility', 'Proven tournament focus'],
      consistency: 88,
      technique: 89,
      mentalStrength: 91,
      fitness: 89,
      followers: 1,
      following: false,
      bio: `Grassroots ${sport} athlete actively competing in ${level} fixtures, verified coach drills, and computer-vision AIT assessments.`
    };

    if (onAddAthlete) {
      onAddAthlete(newAth);
    }

    setName('');
    setCity('');
    setState('');
    setAchievements('');
    setShowAddModal(false);
    setToastMessage(`SuperProfile for ${newAth.name} (${level} Level) registered successfully!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSelectSuggestion = (sug: { label: string; type: string }) => {
    if (sug.type === 'sport') {
      const matchKey = Object.keys(SPORT_THEMES).find(
        (k) => SPORT_THEMES[k].name.toLowerCase() === sug.label.toLowerCase() || k.toLowerCase() === sug.label.toLowerCase()
      );
      if (matchKey) {
        setSelectedSport(matchKey);
        setSearchQuery('');
      } else {
        setSearchQuery(sug.label);
      }
    } else {
      setSearchQuery(sug.label);
    }
    setIsSearchFocused(false);
  };

  const uniqueRegions = useMemo(() => {
    const set = new Set<string>();
    allAthletes.forEach((a) => {
      if (a.city) set.add(a.city);
      if (a.state) set.add(a.state);
    });
    return ['All', ...Array.from(set).slice(0, 8)];
  }, [allAthletes]);

  return (
    <div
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
        className="w-full max-w-full sm:max-w-7xl mx-auto flex flex-col min-w-0 px-3.5 sm:px-6 md:px-8 py-4 pb-28"
        style={{
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box'
        }}
      >
        {/* Toast Notice */}
        {toastMessage && (
          <div className="mb-4 p-3.5 bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-between shadow-xl backdrop-blur-md animate-in fade-in w-full max-w-full min-w-0 box-border">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-emerald-400 hover:text-white text-xs shrink-0 cursor-pointer ml-2">
              ✕
            </button>
          </div>
        )}

        {/* TOP TALENT SECTION HEADER BANNER */}
        <div
          className="bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622] p-5 sm:p-7 rounded-3xl border border-emerald-400/40 shadow-[0_16px_45px_rgba(16,185,129,0.28)] relative overflow-hidden transition-colors duration-300 mb-6 group w-full max-w-full min-w-0 box-border"
          style={{ height: 'auto', minHeight: 'fit-content', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}
        >
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black uppercase tracking-wider text-white bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm">
                <Compass className="w-3.5 h-3.5 text-emerald-300" />
                Grassroots Talent Radar
              </span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-400 text-black border border-emerald-200 shadow-sm">
                Pan-India
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm leading-tight">
              One8Sports Talent & Sports Directory
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed max-w-2xl font-normal">
              Search any sport across India — from Olympics to state-level traditional games and regional tournaments. Connect with verified SuperProfiles in District (Green), State (Yellow), and National (Red) tiers.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              id="btn-add-superprofile"
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Register SuperProfile
            </button>
          </div>
        </div>
      </div>

      {/* SEARCH BAR WITH AUTOCOMPLETE SUGGESTIONS & FILTERS */}
      <div ref={searchContainerRef} className="relative mb-5 z-30 w-full max-w-full min-w-0 box-border">
        <div className="relative flex items-center w-full max-w-full min-w-0 box-border">
          <Search className="w-4 h-4 text-emerald-400 absolute left-4 pointer-events-none shrink-0" />
          <input
            type="text"
            id="input-talent-search"
            placeholder="Search sport (Cricket, Kho-Kho, Football, Kushti), tournament, or athlete..."
            value={searchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchFocused(true);
            }}
            className="w-full max-w-full min-w-0 box-border bg-[#0E1526] hover:bg-[#111C2E] focus:bg-[#131F33] pl-11 pr-10 py-3.5 rounded-2xl border border-white/15 focus:border-emerald-400 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 transition-all shadow-lg"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dynamic Autocomplete Suggestions Dropdown */}
        {isSearchFocused && autocompleteSuggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-[#0E1526]/98 backdrop-blur-xl border border-emerald-400/40 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 overflow-hidden max-h-80 overflow-y-auto w-full max-w-full box-border">
            <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300 border-b border-white/10 flex items-center justify-between">
              <span>{searchQuery ? 'Matching Search Suggestions' : 'Popular Sports & Regional Tournaments'}</span>
              <span className="text-white/40 font-mono">Tap to filter</span>
            </div>
            <div className="space-y-1 mt-1">
              {autocompleteSuggestions.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(sug)}
                  className="w-full px-3 py-2 rounded-xl text-left hover:bg-emerald-500/15 border border-transparent hover:border-emerald-500/30 transition-all flex items-center justify-between group cursor-pointer box-border"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base shrink-0">{sug.icon}</span>
                    <div className="truncate min-w-0">
                      <span className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300 transition-colors block truncate">
                        {sug.label}
                      </span>
                      <span className="text-[10px] text-white/60 block truncate">{sug.category}</span>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-white/40 group-hover:text-emerald-400 shrink-0 flex items-center gap-1 ml-2">
                    Select <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Tag Recommendations (Horizontal Touch Scroll, zero page blowout) */}
        <div
          className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-1 pr-6 scrollbar-none w-full max-w-full min-w-0 touch-pan-x box-border"
          style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
        >
          <span className="text-[10px] uppercase font-bold text-white/50 shrink-0 mr-1 flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-400 animate-pulse" /> Popular:
          </span>
          {['Kho-Kho', 'Cricket', 'Football', 'Wrestling', 'Mallakhamb', 'Kalaripayattu', 'Badminton'].map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSelectedSport(tag);
                setSearchQuery('');
              }}
              className="px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] text-white/80 hover:text-white transition-all cursor-pointer whitespace-nowrap active:scale-95 shrink-0 box-border"
            >
              {SPORT_THEMES[tag]?.emoji} {tag}
            </button>
          ))}
        </div>
      </div>

      {/* ONE8SPORTS SPORTS DIRECTORY SECTION (Responsive 2-Column Mobile Grid, Emerald Green Active State) */}
      <div className="mb-6 space-y-2.5 w-full max-w-full min-w-0 box-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-1 w-full max-w-full min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5 truncate">
              <Target className="w-4 h-4 text-emerald-400 shrink-0" /> Sports Directory
            </span>
            <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
              {selectedSport === 'All' ? 'All 15 Disciplines' : selectedSport}
            </span>
          </div>
          {selectedSport !== 'All' && (
            <button
              onClick={() => setSelectedSport('All')}
              className="text-[11px] text-emerald-400 hover:text-emerald-300 font-bold cursor-pointer shrink-0 self-start sm:self-auto hover:underline"
            >
              Reset to All Sports
            </button>
          )}
        </div>

        {/* Responsive Grid: 2 columns on mobile, 3 on tablet, 4-5 on desktop - 100% contained, zero horizontal blowout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-2.5 w-full max-w-full min-w-0 box-border">
          {Object.values(SPORT_THEMES).map((sportItem) => {
            const isSelected = selectedSport === sportItem.id;

            return (
              <button
                key={sportItem.id}
                id={`filter-sport-${sportItem.id.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                onClick={() => setSelectedSport(sportItem.id)}
                className={`w-full min-w-0 px-3 py-2.5 rounded-2xl text-xs font-black transition-all duration-300 flex items-center justify-between gap-1.5 cursor-pointer active:scale-95 border box-border ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white border-emerald-400 shadow-[0_4px_16px_rgba(16,185,129,0.35)] ring-2 ring-emerald-400/40'
                    : 'bg-[#0E1526] text-white/80 border-white/10 hover:border-emerald-400/40 hover:text-white hover:bg-[#131D33]'
                }`}
                title={`Filter by ${sportItem.name}`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="text-base shrink-0">{sportItem.emoji}</span>
                  <span className="truncate text-left">{sportItem.name}</span>
                </div>
                {isSelected ? (
                  <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-200 shrink-0" />
                ) : sportItem.category === 'traditional' ? (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/60 uppercase shrink-0 font-medium">
                    State
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* FILTER CONTROLS: LEVEL AND REGION (Constrained Grid & Touch Pan) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 bg-[#0E1526]/80 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md w-full max-w-full min-w-0 box-border">
        {/* Competition Level Filter */}
        <div className="min-w-0 w-full max-w-full box-border">
          <label className="block text-[10px] font-black uppercase tracking-wider text-white/60 mb-1.5 truncate">
            Competition Level Filter (Matches Card Colors)
          </label>
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none w-full max-w-full min-w-0 touch-pan-x box-border"
            style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
          >
            {[
              { id: 'All', label: 'All Levels', badge: '⚡' },
              { id: 'District', label: 'District (Green)', badge: '📍', color: 'hover:border-emerald-400' },
              { id: 'State', label: 'State (Yellow)', badge: '🏛️', color: 'hover:border-amber-400' },
              { id: 'National', label: 'National (Red)', badge: '🇮🇳', color: 'hover:border-red-400' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer active:scale-95 flex items-center gap-1.5 border shrink-0 box-border ${
                  selectedLevel === lvl.id
                    ? lvl.id === 'District'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-400 shadow-md shadow-emerald-500/30'
                      : lvl.id === 'State'
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black border-amber-300 shadow-md shadow-amber-500/30'
                      : lvl.id === 'National'
                      ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-400 shadow-md shadow-red-500/30'
                      : 'bg-blue-600 text-white border-blue-400'
                    : 'bg-[#080D18] text-white/70 border-white/10 hover:text-white'
                }`}
              >
                <span>{lvl.badge}</span>
                <span>{lvl.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Region / District Filter */}
        <div className="min-w-0 w-full max-w-full box-border">
          <label className="block text-[10px] font-black uppercase tracking-wider text-white/60 mb-1.5 truncate">
            District / State Filter
          </label>
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none w-full max-w-full min-w-0 touch-pan-x box-border"
            style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
          >
            {uniqueRegions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer active:scale-95 border shrink-0 box-border ${
                  selectedRegion === reg
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-blue-400 shadow-md'
                    : 'bg-[#080D18] text-white/70 border-white/10 hover:text-white'
                }`}
              >
                {reg === 'All' ? '🇮🇳 All Regions' : reg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* VIEW SELECTOR TABS (NOW TOUCH-SCROLLABLE WITH SHRINK-0, PREVENTS 750PX HORIZONTAL EXPANSION) */}
      <div
        className="flex items-center overflow-x-auto scrollbar-none border-b border-white/10 mb-6 w-full max-w-full min-w-0 touch-pan-x box-border gap-2 pb-0.5"
        style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
      >
        {[
          { key: 'all', label: 'All Results', count: filteredAthletes.length + filteredTournaments.length },
          { key: 'athletes', label: 'SuperProfiles', badge: 'Tier Cards', count: filteredAthletes.length },
          { key: 'tournaments', label: 'Regional Tournaments', count: filteredTournaments.length },
          { key: 'state-sports', label: 'State Sports Directory', count: Object.keys(SPORT_THEMES).filter((k) => SPORT_THEMES[k].category === 'traditional').length }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveViewTab(tab.key as any)}
            className={`pb-3 px-3 text-xs sm:text-sm font-black border-b-2 transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 box-border ${
              activeViewTab === tab.key
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="hidden sm:inline text-[9px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30">
                {tab.badge}
              </span>
            )}
            <span className={`text-[10px] px-2 py-0.2 rounded-full ${activeViewTab === tab.key ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/60'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* 1. ATHLETES / TALENT SECTION (GREEN, YELLOW, RED GRADIENT CARDS)          */}
      {/* ========================================================================= */}
      {(activeViewTab === 'all' || activeViewTab === 'athletes') && (
        <div className="space-y-4 mb-8 w-full max-w-full min-w-0 box-border">
          <div className="flex justify-between items-center flex-wrap gap-2 w-full min-w-0">
            <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Verified SuperProfiles ({filteredAthletes.length})</span>
            </h3>
            <span className="text-[11px] text-white/70">
              Color Matches Competition Level Tier
            </span>
          </div>

          {filteredAthletes.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 sm:p-10 text-center bg-[#0E1526] rounded-3xl border border-white/15 shadow-xl w-full max-w-full min-w-0 box-border">
              <SlidersHorizontal className="w-10 h-10 text-emerald-400/50 mb-3" />
              <p className="text-base font-black text-white">No athletes match this sport or filter</p>
              <p className="text-xs text-white/70 mt-1 max-w-sm">
                Register a new SuperProfile for {selectedSport !== 'All' ? selectedSport : 'your sport'} to showcase your metrics on the One8Sports talent radar.
              </p>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="mt-4 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white rounded-2xl text-xs font-black shadow-lg shadow-emerald-500/30 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Plus className="w-4 h-4" /> Register Athlete in {selectedSport !== 'All' ? selectedSport : 'One8Sports'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full max-w-full min-w-0 box-border">
              {filteredAthletes.map((athlete) => {
                const theme = getTalentCardTheme(athlete.competitiveLevel);

                return (
                  <div
                    key={athlete.id}
                    id={`talent-card-${athlete.id}`}
                    className={`relative overflow-hidden rounded-3xl p-5 sm:p-6 ${theme.cardGradient} border ${theme.border} ${theme.glow} flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] group shadow-xl w-full max-w-full min-w-0 box-border`}
                  >
                    {/* Glowing ambient light orb in top corner */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

                    <div className="relative z-10 space-y-4 min-w-0">
                      {/* Top Header Row with Competition Level Badge */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border flex items-center gap-1.5 shadow-sm ${theme.badgeStyle}`}>
                          <span>{theme.icon}</span>
                          <span>{athlete.competitiveLevel || 'District'} Level</span>
                        </span>

                        <span className="text-[10px] font-black uppercase bg-black/40 text-white px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-sm">
                          {athlete.sport}
                        </span>
                      </div>

                      {/* Profile Photo and Headline */}
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="relative shrink-0">
                          <img
                            src={athlete.avatarUrl}
                            alt={athlete.name}
                            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-lg"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute -bottom-1 -right-1 bg-black/80 backdrop-blur-sm text-white text-[9px] font-black px-2 py-0.5 rounded-md border border-white/20 shadow-sm flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                            <span>{athlete.scoutRating}</span>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <h4 className="text-base font-black text-white truncate drop-shadow-sm leading-tight">
                              {athlete.name}
                            </h4>
                            <BadgeCheck className="w-4 h-4 text-white/90 shrink-0" />
                          </div>

                          <div className="flex items-center gap-1 text-xs text-white/80 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-white/90 shrink-0" />
                            <span className="truncate font-medium">
                              {athlete.district || athlete.city}, {athlete.state || 'India'}
                            </span>
                          </div>

                          <span className="text-[11px] font-medium text-white/70 block mt-0.5 truncate">
                            Age: <strong className="text-white font-bold">{athlete.age} yrs</strong> • {athlete.experience || 'Grassroots'}
                          </span>
                        </div>
                      </div>

                      {/* Bio or Strengths Snippet */}
                      {athlete.strengths && athlete.strengths.length > 0 && (
                        <div className="text-[11px] text-white/90 bg-black/25 p-2 rounded-xl border border-white/10 line-clamp-1">
                          <strong className="text-white font-black">Top Strength:</strong> {athlete.strengths[0]}
                        </div>
                      )}

                      {/* Core Specs Ribbon */}
                      <div className={`grid grid-cols-3 gap-2 p-2.5 rounded-2xl border text-center ${theme.statsBg} w-full min-w-0 box-border`}>
                        <div className="min-w-0">
                          <span className="text-[9px] text-white/70 block uppercase font-bold truncate">Height</span>
                          <span className="text-xs font-black text-white truncate block">{athlete.height || "5'10\""}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] text-white/70 block uppercase font-bold truncate">Weight</span>
                          <span className="text-xs font-black text-white truncate block">{athlete.weight || '70 kg'}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] text-white/70 block uppercase font-bold truncate">Scout Index</span>
                          <span className="text-xs font-black text-white truncate block">{athlete.scoutRating || 90}/100</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons Row */}
                    <div className="relative z-10 flex gap-2.5 pt-3.5 mt-3 border-t border-white/15 w-full min-w-0 box-border">
                      <button
                        type="button"
                        id={`btn-follow-ath-${athlete.id}`}
                        onClick={() => onFollowAthlete(athlete.id)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 truncate ${
                          athlete.following ? theme.followBtnActive : theme.followBtnIdle
                        }`}
                      >
                        {athlete.following ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3] shrink-0" /> <span className="truncate">Following</span>
                          </>
                        ) : (
                          <>
                            <Users className="w-3.5 h-3.5 shrink-0" /> <span className="truncate">Follow ({athlete.followers || 1})</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        id={`btn-view-dossier-${athlete.id}`}
                        onClick={() => onSelectAthlete(athlete)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 truncate ${theme.dossierBtn}`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> <span className="truncate">View Dossier</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. REGIONAL TOURNAMENTS SECTION                                           */}
      {/* ========================================================================= */}
      {(activeViewTab === 'all' || activeViewTab === 'tournaments') && (
        <div className="space-y-4 mb-8 w-full max-w-full min-w-0 box-border">
          <div className="flex justify-between items-center flex-wrap gap-2 w-full min-w-0">
            <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Regional Tournaments & Cups ({filteredTournaments.length})</span>
            </h3>
            {onNavigateToTournaments && (
              <button
                type="button"
                onClick={onNavigateToTournaments}
                className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer shrink-0"
              >
                Open Tournaments Hub <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {filteredTournaments.length === 0 ? (
            <div className="p-8 text-center bg-[#0E1526] rounded-3xl border border-white/10 w-full max-w-full min-w-0 box-border">
              <Trophy className="w-8 h-8 text-amber-400/50 mx-auto mb-2" />
              <p className="text-sm font-bold text-white">No tournaments found for this search</p>
              <p className="text-xs text-white/70 mt-1">Try selecting another sport or clearing your search filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-full min-w-0 box-border">
              {filteredTournaments.map((tour) => (
                <div
                  key={tour.id}
                  className="bg-gradient-to-br from-[#854D0E]/30 via-[#0E1526] to-[#451A03]/40 rounded-3xl p-5 border border-amber-400/30 hover:border-amber-400/70 transition-all duration-300 hover:shadow-[0_12px_36px_rgba(245,158,11,0.2)] flex flex-col justify-between group w-full max-w-full min-w-0 box-border"
                >
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 border border-amber-300 shadow-sm shrink-0">
                        {tour.badge}
                      </span>
                      <span className="text-[10px] font-black text-amber-300 font-mono">
                        Prize: {tour.prizePool}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-black text-white group-hover:text-amber-300 transition-colors drop-shadow-sm leading-tight truncate">
                        {tour.title}
                      </h4>
                      <p className="text-xs text-white/80 mt-1 flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{tour.venue}, {tour.city}, {tour.state}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-black/40 p-2.5 rounded-2xl border border-white/10 text-center text-[11px] w-full min-w-0 box-border">
                      <div className="min-w-0">
                        <span className="text-[9px] text-white/60 uppercase block truncate">Sport</span>
                        <span className="font-bold text-white truncate block">{tour.sport}</span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-white/60 uppercase block truncate">Dates</span>
                        <span className="font-bold text-white truncate block">{tour.dates}</span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-white/60 uppercase block truncate">Entry Fee</span>
                        <span className="font-bold text-emerald-400 truncate block">{tour.entryFee}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/10 flex justify-between items-center flex-wrap gap-2">
                    <span className="text-[10px] text-white/70 font-medium truncate">{tour.teamsCount}</span>
                    <button
                      type="button"
                      onClick={onNavigateToTournaments}
                      className="px-4 py-2 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-md hover:brightness-110 transition-all cursor-pointer active:scale-95 flex items-center gap-1 shrink-0"
                    >
                      <Trophy className="w-3 h-3" /> View & Register
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. STATE SPORTS & TRADITIONAL INDIAN GAMES DIRECTORY                      */}
      {/* ========================================================================= */}
      {(activeViewTab === 'all' || activeViewTab === 'state-sports') && (
        <div className="space-y-4 mb-6 w-full max-w-full min-w-0 box-border">
          <div className="flex justify-between items-center flex-wrap gap-2 w-full min-w-0">
            <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400 shrink-0" />
              <span>State-Level & Traditional Indian Sports Directory</span>
            </h3>
            <span className="text-[11px] text-white/70">
              Grassroots Recognition Across 28 States
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 w-full max-w-full min-w-0 box-border">
            {[
              {
                name: 'Kho-Kho',
                origin: 'Maharashtra & Pan-India',
                type: 'State Traditional Sport',
                desc: 'Ancient tag sport emphasizing explosive dodging, pole dives, and agility. Official Khelo India and National Games discipline.',
                color: 'border-purple-400/40 bg-purple-950/20',
                btnColor: 'bg-purple-600 text-white'
              },
              {
                name: 'Mallakhamb',
                origin: 'State Sport of Madhya Pradesh & Maharashtra',
                type: 'Traditional Aerial & Pole Gymnastics',
                desc: 'Ancient yogic gymnastics performed on a vertical wooden pole or hanging rope, developing core tendon torque.',
                color: 'border-cyan-400/40 bg-cyan-950/20',
                btnColor: 'bg-cyan-600 text-white'
              },
              {
                name: 'Kalaripayattu',
                origin: 'State Martial Art of Kerala',
                type: 'Oldest Living Martial Art',
                desc: 'Legendary dynamic martial combat system combining animal postures, flexibility, sword drills, and marma therapy.',
                color: 'border-pink-400/40 bg-pink-950/20',
                btnColor: 'bg-pink-600 text-white'
              },
              {
                name: 'Silambam',
                origin: 'Tamil Nadu',
                type: 'Traditional Weapon-Based Martial Art',
                desc: 'Ancient staff martial art from Tamil Nadu recorded in Sangam literature. Fosters rapid footwork and kinetic reflex.',
                color: 'border-emerald-400/40 bg-emerald-950/20',
                btnColor: 'bg-emerald-600 text-white'
              },
              {
                name: 'Kushti (Pehlwani)',
                origin: 'Haryana, Punjab, Maharashtra (Kolhapur)',
                type: 'Traditional Mud Wrestling',
                desc: 'Ancient Akhada wrestling tradition with high physical conditioning, producing India’s Olympic wrestling champions.',
                color: 'border-amber-400/40 bg-amber-950/20',
                btnColor: 'bg-amber-500 text-slate-950 font-black'
              },
              {
                name: 'Thang-Ta',
                origin: 'Manipur',
                type: 'North-East Martial Combat',
                desc: 'Graceful martial art combining sword (Thang) and spear (Ta), integral to Manipur’s proud athletic history.',
                color: 'border-rose-400/40 bg-rose-950/20',
                btnColor: 'bg-rose-600 text-white'
              }
            ].map((sp, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-3xl border ${sp.color} backdrop-blur-md flex flex-col justify-between space-y-3 transition-all hover:-translate-y-1 w-full max-w-full min-w-0 box-border`}
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
                    <h4 className="text-sm font-black text-white truncate">{sp.name}</h4>
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-white/10 text-white border border-white/20 truncate">
                      {sp.origin}
                    </span>
                  </div>
                  <span className="text-[10px] text-white/80 font-bold block">{sp.type}</span>
                  <p className="text-xs text-white/70 mt-1.5 leading-relaxed font-normal">{sp.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cleanName = sp.name.split(' ')[0];
                    setSelectedSport(cleanName);
                    setActiveViewTab('athletes');
                  }}
                  className={`w-full py-2 rounded-xl text-xs font-black transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1 ${sp.btnColor}`}
                >
                  <Search className="w-3 h-3" /> Find {sp.name} Athletes
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. MODAL: REGISTER NEW ATHLETE SUPERPROFILE                               */}
      {/* ========================================================================= */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4">
          <form
            onSubmit={handleCreateAthlete}
            className="bg-[#0E1526] border border-emerald-400/40 rounded-3xl p-5 sm:p-6 max-w-lg w-full max-w-[95vw] space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 box-border"
          >
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-black text-white">Create Verified Athlete SuperProfile</h3>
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
                  Full Athlete Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3.5 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Sport *
                  </label>
                  <select
                    value={sport}
                    onChange={(e) => setSport(e.target.value as SportType)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
                  >
                    {['Cricket', 'Football', 'Hockey', 'Badminton', 'Kabaddi', 'Kho-Kho', 'Wrestling', 'Mallakhamb', 'Kalaripayattu', 'Athletics', 'Basketball', 'Volleyball', 'Boxing', 'Archery'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Playing Level (Card Color) *
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as PlayingLevel)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
                  >
                    <option value="District">District Level (Green Card)</option>
                    <option value="State">State Level (Golden-Yellow Card)</option>
                    <option value="National">National Level (Vibrant Red Card)</option>
                    <option value="International">International (Royal Blue Card)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    City / District *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Malappuram, Sangrur"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Maharashtra, Punjab, Kerala"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Height
                  </label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                    Weight
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full h-10 bg-[#080D18] border border-white/20 rounded-xl px-3 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-white/80 mb-1">
                  Key Achievements & Highlights
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Captain of district squad, MCA League Top Scorer, Zonal trialist..."
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  className="w-full bg-[#080D18] border border-white/20 rounded-xl p-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400 resize-none"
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
                className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-black rounded-xl text-xs shadow-lg shadow-emerald-500/30 cursor-pointer active:scale-95 transition-all"
              >
                Save SuperProfile
              </button>
            </div>
          </form>
        </div>
      )}
      </div>
    </div>
  );
}
