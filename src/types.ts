export type SportType =
  | 'Cricket'
  | 'Football'
  | 'Hockey'
  | 'Badminton'
  | 'Kabaddi'
  | 'Kho-Kho'
  | 'Wrestling'
  | 'Mallakhamb'
  | 'Kalaripayattu'
  | 'Basketball'
  | 'Volleyball'
  | 'Tennis'
  | 'Athletics'
  | 'Boxing'
  | 'Archery'
  | 'Silambam';

export type UserRole = 'Athlete' | 'Parent' | 'Coach' | 'Ground Owner' | 'Organizer';

export type PlayingLevel = 'District' | 'State' | 'National' | 'International';

export interface SuperProfileInfo {
  height: string;
  weight: string;
  experience: string;
  competitiveLevel: PlayingLevel;
  levelBadge: string;
  matchesPlayed: number | string;
  district: string;
  state: string;
  achievementsSummary: string;
  verifiedBadge?: boolean;
}

export interface AthleteProfile {
  id: string;
  name: string;
  sport: SportType;
  city: string;
  state?: string;
  district?: string;
  age: number;
  skillLevel?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro' | 'Elite';
  scoutRating: number;
  rating?: number;
  avatarUrl: string;
  height?: string;
  weight?: string;
  experience?: string;
  competitiveLevel?: PlayingLevel;
  levelBadge?: string;
  matchesPlayed?: number | string;
  superProfile?: SuperProfileInfo;
  stats: { label: string; value: string | number }[];
  skills?: {
    speed: number;
    stamina: number;
    ballControl: number;
    passing: number;
    shooting: number;
  };
  strengths: string[];
  improvements?: string[];
  consistency: number;
  technique: number;
  mentalStrength: number;
  fitness: number;
  followers: number;
  following: boolean;
  isDiscoveredTalent?: boolean;
  aiTalentBadge?: string;
  bio?: string;
}

export interface MatchScore {
  id: string;
  sport: SportType;
  teamA: { name: string; score: string; logo: string; details?: string };
  teamB: { name: string; score: string; logo: string; details?: string };
  status: 'live' | 'upcoming' | 'completed';
  time: string;
  venue: string;
  roundOrGroup: string;
  ballByBall?: { event: string; detail: string; inning?: string }[];
  stats?: { label: string; teamA: string | number; teamB: string | number }[];
}

export interface Tournament {
  id: string;
  title: string;
  sport: SportType;
  coverImage: string;
  startDate: string;
  endDate: string;
  city: string;
  state?: string;
  venueName?: string;
  venueAddress?: string;
  entryFee: number;
  prizePool: string;
  sponsors: string[];
  maxTeams: number;
  registeredTeamsCount: number;
  description: string;
  bracket?: {
    round: string;
    matches: { teamA: string; scoreA?: number; teamB: string; scoreB?: number; status: string }[];
  }[];
}

export interface Ground {
  id: string;
  name: string;
  sport: SportType;
  city: string;
  state?: string;
  district?: string;
  address?: string;
  image: string;
  galleryImages?: string[];
  turfType?: string;
  rating: number;
  pricePerHour: number;
  slots: string[];
  amenities: string[];
}

export interface Coach {
  id: string;
  name: string;
  sport: SportType;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  pricePer30Min?: number;
  specialties: string[];
  roleTitle?: string;
  organization?: string;
  state?: string;
  district?: string;
  bio?: string;
  guidanceTips?: string[];
  isRanjitBajajTeam?: boolean;
  badge?: string;
  height?: string;
  weight?: string;
  experience?: string;
  coachingLevel?: PlayingLevel;
  levelBadge?: string;
  superProfile?: {
    height?: string;
    weight?: string;
    experience: string;
    level: PlayingLevel;
    levelBadge: string;
    district?: string;
    state: string;
    careerHighlights: string;
  };
}

export interface CommunityPost {
  id: string;
  author: { name: string; avatarUrl: string; role: string };
  content: string;
  sport: SportType;
  city: string;
  likes: number;
  comments: { id: string; author: string; content: string; time: string }[];
  time: string;
  likedByMe?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'match' | 'booking' | 'community' | 'tournament';
  read: boolean;
}
