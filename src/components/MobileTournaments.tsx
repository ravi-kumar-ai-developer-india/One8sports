import React, { useState } from 'react';
import { Tournament, SportType, Ground } from '../types';
import {
  Calendar,
  Trophy,
  MapPin,
  Plus,
  X,
  Users,
  Award,
  DollarSign,
  Compass,
  Navigation,
  Layers,
  ZoomIn,
  ZoomOut,
  Search,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Star,
  Sparkles,
  ChevronRight,
  Locate,
  Landmark
} from 'lucide-react';
import { SelectedLocation, ALL_INDIAN_STATES_AND_UTS } from '../data/indiaLocations';

interface TournamentsProps {
  tournaments: Tournament[];
  onCreateTournament: (tour: Tournament) => void;
  currentLocation?: SelectedLocation;
  grounds?: Ground[];
}

export interface TournamentGroundVenue {
  id: string;
  name: string;
  sport: SportType;
  city: string;
  state: string;
  address: string;
  image: string;
  turfType: string;
  rating: number;
  capacity: string;
  amenities: string[];
  activeTournamentsCount: number;
  mapCoords: { x: number; y: number }; // percentage on map canvas (0-100)
  pricePerHour?: number;
}

export default function MobileTournaments({
  tournaments,
  onCreateTournament,
  currentLocation,
  grounds = []
}: TournamentsProps) {
  const [activeTab, setActiveTab] = useState<'explore' | 'organizer'>('explore');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [locationFilterActive, setLocationFilterActive] = useState<boolean>(false);
  const [selectedSportFilter, setSelectedSportFilter] = useState<string>('All');

  // Map & Venues View specific states
  const [venueSearchQuery, setVenueSearchQuery] = useState<string>('');
  const [selectedVenueSportFilter, setSelectedVenueSportFilter] = useState<string>('All');
  const [mapRadius, setMapRadius] = useState<'nearby' | 'district' | 'all'>('nearby');
  const [selectedMapPin, setSelectedMapPin] = useState<{
    type: 'tournament' | 'venue';
    id: string;
    item: any;
  } | null>(null);
  const [mapZoom, setMapZoom] = useState<number>(1);

  // Form states for creating a tournament
  const [title, setTitle] = useState('');
  const [sport, setSport] = useState<SportType>('Cricket');
  const [state, setState] = useState(currentLocation?.state || 'Maharashtra');
  const [city, setCity] = useState(currentLocation?.district || '');
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [entryFee, setEntryFee] = useState('');
  const [prizePool, setPrizePool] = useState('');
  const [maxTeams, setMaxTeams] = useState('16');
  const [description, setDescription] = useState('');

  const sportsList: SportType[] = ['Cricket', 'Football', 'Hockey', 'Badminton', 'Kabaddi', 'Basketball', 'Volleyball'];
  const [formError, setFormError] = useState<string | null>(null);

  // Default verified grassroots ground venues
  const defaultVenues: TournamentGroundVenue[] = [
    {
      id: 'ven-shivaji-park',
      name: 'Shivaji Park Sports Arena',
      sport: 'Cricket',
      city: 'Mumbai',
      state: 'Maharashtra',
      address: 'Dadar West, Shivaji Park, Mumbai 400028',
      image: 'https://images.unsplash.com/photo-1531415080290-bc98545bab3f?w=800&auto=format&fit=crop',
      turfType: 'BCCI Standard Red Soil Pitch & Practice Nets',
      rating: 4.9,
      capacity: '15,000 Spectators',
      amenities: ['Floodlights', 'Pavilion Dugouts', 'Digital Scoreboard', 'Locker Rooms', 'Parking', 'First Aid'],
      activeTournamentsCount: 2,
      mapCoords: { x: 28, y: 54 },
      pricePerHour: 1400
    },
    {
      id: 'ven-cooperage-ground',
      name: 'Cooperage Football Ground',
      sport: 'Football',
      city: 'Mumbai',
      state: 'Maharashtra',
      address: 'Maharshi Karve Road, Nariman Point, Mumbai 400021',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop',
      turfType: 'FIFA 2-Star Quality Pro Monofilament Astroturf',
      rating: 4.8,
      capacity: '5,000 Spectators',
      amenities: ['Floodlights', 'Team Dressing Rooms', 'Media Box', 'Player Tunnel', 'First Aid'],
      activeTournamentsCount: 1,
      mapCoords: { x: 34, y: 62 },
      pricePerHour: 1800
    },
    {
      id: 'ven-indira-gandhi',
      name: 'Indira Gandhi Indoor Stadium Arena',
      sport: 'Badminton',
      city: 'Delhi NCR',
      state: 'Delhi',
      address: 'Near ITO, Vikram Nagar, New Delhi 110002',
      image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop',
      turfType: 'BWF Approved Teakwood Floor with Yonex Synthetic Mats',
      rating: 5.0,
      capacity: '14,000 Spectators',
      amenities: ['Air Conditioning', 'High-Lux Floodlights', 'Warm-up Arena', 'Press Room', 'Physio Unit'],
      activeTournamentsCount: 2,
      mapCoords: { x: 42, y: 24 },
      pricePerHour: 1200
    },
    {
      id: 'ven-kanteerava',
      name: 'Kanteerava Sports Complex',
      sport: 'Football',
      city: 'Bengaluru',
      state: 'Karnataka',
      address: 'Kasturba Road, Sampangi Rama Nagara, Bengaluru 560001',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&auto=format&fit=crop',
      turfType: 'Natural Bermuda Grass & 8-Lane Synthetic Athletic Track',
      rating: 4.9,
      capacity: '24,000 Spectators',
      amenities: ['Floodlights', 'Player Lounge', 'Commentary Box', 'Video Review Room', 'Parking'],
      activeTournamentsCount: 1,
      mapCoords: { x: 46, y: 74 },
      pricePerHour: 2200
    },
    {
      id: 'ven-dy-patil',
      name: 'D.Y. Patil Sports Stadium & Academy',
      sport: 'Cricket',
      city: 'Navi Mumbai',
      state: 'Maharashtra',
      address: 'Sector 7, Nerul, Navi Mumbai 400706',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop',
      turfType: 'Olympic Multi-Sport Oval with 10 Central Turf Pitches',
      rating: 4.9,
      capacity: '45,000 Spectators',
      amenities: ['LED Floodlights', 'Cantilever Roof', '9 Canopy Pavilions', 'Practice Nets', 'Gym'],
      activeTournamentsCount: 3,
      mapCoords: { x: 38, y: 52 },
      pricePerHour: 2500
    },
    {
      id: 'ven-salt-lake',
      name: 'Salt Lake Sports Arena & Hockey Complex',
      sport: 'Hockey',
      city: 'Kolkata',
      state: 'West Bengal',
      address: 'JB Block, Sector III, Bidhannagar, Kolkata 700106',
      image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&auto=format&fit=crop',
      turfType: 'Poligras Olympic Water-Based Astroturf',
      rating: 4.8,
      capacity: '12,000 Spectators',
      amenities: ['Floodlights', 'Ice Baths', 'Technical Table', 'Dugouts', 'Doping Control Room'],
      activeTournamentsCount: 1,
      mapCoords: { x: 75, y: 46 },
      pricePerHour: 1500
    },
    {
      id: 'ven-balayogi',
      name: 'G.M.C. Balayogi Indoor Arena',
      sport: 'Basketball',
      city: 'Hyderabad',
      state: 'Telangana',
      address: 'Old Mumbai Highway, Gachibowli, Hyderabad 500032',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop',
      turfType: 'FIBA Approved Level 1 Hardwood Spring Court',
      rating: 4.9,
      capacity: '5,000 Spectators',
      amenities: ['4-Sided Video Cube', 'Climate Control', 'Team Lockers', 'Physio Unit', 'VIP Lounge'],
      activeTournamentsCount: 2,
      mapCoords: { x: 48, y: 58 },
      pricePerHour: 1600
    },
    {
      id: 'ven-tau-devi-lal',
      name: 'Tau Devi Lal Sports Stadium',
      sport: 'Kabaddi',
      city: 'Gurugram',
      state: 'Haryana',
      address: 'Near Subhash Chowk, Sector 38, Gurugram 122001',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=800&auto=format&fit=crop',
      turfType: 'Pro-Kabaddi High-Density Foam Mats & Floodlit Clay Arena',
      rating: 4.7,
      capacity: '10,000 Spectators',
      amenities: ['Floodlights', 'Mat Sanitizing Unit', 'Electronic Scoreboards', 'PA System'],
      activeTournamentsCount: 1,
      mapCoords: { x: 36, y: 20 },
      pricePerHour: 1100
    }
  ];

  // Merge default venues with any custom grounds passed in
  const allAvailableVenues: TournamentGroundVenue[] = [
    ...defaultVenues,
    ...grounds.map((g, idx) => ({
      id: g.id,
      name: g.name,
      sport: g.sport,
      city: g.city,
      state: g.state || 'India',
      address: g.address || `${g.name}, ${g.city}`,
      image: g.image,
      turfType: g.turfType || 'Synthetic Turf',
      rating: g.rating || 4.9,
      capacity: '2,500 Spectators',
      amenities: g.amenities || ['Floodlights', 'Changing Rooms', 'Parking'],
      activeTournamentsCount: 1,
      mapCoords: {
        x: 20 + ((idx * 27) % 60),
        y: 30 + ((idx * 19) % 50)
      },
      pricePerHour: g.pricePerHour
    }))
  ];

  // Filter ground venues based on sport and search query
  const filteredVenues = allAvailableVenues.filter((v) => {
    const matchesSport = selectedVenueSportFilter === 'All' || v.sport === selectedVenueSportFilter;
    const matchesSearch =
      v.name.toLowerCase().includes(venueSearchQuery.toLowerCase()) ||
      v.city.toLowerCase().includes(venueSearchQuery.toLowerCase()) ||
      v.turfType.toLowerCase().includes(venueSearchQuery.toLowerCase());
    const matchesLocation =
      !locationFilterActive ||
      !currentLocation ||
      v.state.toLowerCase() === currentLocation.state.toLowerCase() ||
      v.city.toLowerCase() === currentLocation.district.toLowerCase();
    return matchesSport && matchesSearch && matchesLocation;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!title.trim() || !city.trim() || !startDate || !endDate || !prizePool.trim()) {
      setFormError('Please fill in tournament title, city, dates, and prize pool.');
      return;
    }

    const newTour: Tournament = {
      id: `tour-${Date.now()}`,
      title: title.trim(),
      sport,
      coverImage: getSportDefaultCover(sport),
      startDate,
      endDate,
      city: city.trim(),
      state: state.trim(),
      venueName: venueName.trim() || `${city.trim()} Sports Complex`,
      venueAddress: venueAddress.trim() || `${venueName.trim() || city.trim()}, ${state.trim()}`,
      entryFee: parseFloat(entryFee) || 0,
      prizePool: prizePool.trim(),
      sponsors: ['One8Sports Grassroots Cup'],
      maxTeams: parseInt(maxTeams) || 16,
      registeredTeamsCount: 1,
      description: description.trim() || `Official ${sport} tournament hosted in ${city.trim()}, ${state.trim()}.`,
      bracket: [
        {
          round: 'Quarterfinals',
          matches: [
            { teamA: 'Local Academy A', teamB: 'Local Academy B', status: 'Pending' },
            { teamA: 'Local Academy C', teamB: 'Local Academy D', status: 'Pending' }
          ]
        },
        {
          round: 'Finals',
          matches: [{ teamA: 'TBD', teamB: 'TBD', status: 'Pending' }]
        }
      ]
    };

    onCreateTournament(newTour);

    // Reset form
    setTitle('');
    setCity('');
    setVenueName('');
    setVenueAddress('');
    setStartDate('');
    setEndDate('');
    setEntryFee('');
    setPrizePool('');
    setDescription('');

    // Toggle tab
    setActiveTab('explore');
    setSelectedTournament(newTour);
  };

  const handleHostAtVenue = (venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    sport: SportType;
  }) => {
    setVenueName(venue.name);
    setVenueAddress(venue.address);
    setCity(venue.city);
    setState(venue.state);
    if (sportsList.includes(venue.sport)) {
      setSport(venue.sport);
    }
    setActiveTab('organizer');
  };

  const getSportDefaultCover = (s: SportType) => {
    switch (s) {
      case 'Cricket':
        return 'https://images.unsplash.com/photo-1531415080290-bc98545bab3f?w=600&auto=format&fit=crop';
      case 'Football':
        return 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop';
      case 'Badminton':
        return 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop';
      case 'Basketball':
        return 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop';
      case 'Volleyball':
        return 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&auto=format&fit=crop';
      default:
        return 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&auto=format&fit=crop';
    }
  };

  const filteredTournaments = tournaments.filter((t) => {
    const matchesSport = selectedSportFilter === 'All' || t.sport === selectedSportFilter;
    const matchesLocation =
      !locationFilterActive ||
      !currentLocation ||
      (t.state && t.state.toLowerCase() === currentLocation.state.toLowerCase()) ||
      (t.city && t.city.toLowerCase() === currentLocation.district.toLowerCase());
    return matchesSport && matchesLocation;
  });

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-5 pb-24 select-none max-w-7xl mx-auto w-full">
      {/* Page Header Banner in Vibrant Yellow/Amber Gradient matching Home Quick Action */}
      <div
        id="find-tournaments-banner"
        className="bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03] p-6 sm:p-7 rounded-3xl border border-amber-400/50 shadow-[0_16px_45px_rgba(245,158,11,0.28)] relative transition-all duration-300 mb-6 group w-full max-w-full min-w-0 box-border"
        style={{ height: 'auto', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}
      >
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-black uppercase tracking-wider text-black bg-amber-400 px-3 py-1 rounded-full border border-amber-300 inline-flex items-center gap-1.5 shadow-sm shrink-0">
                <Trophy className="w-3.5 h-3.5 text-black fill-black" />
                Championships & Tournaments
              </span>
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-200 border border-amber-400/30 shrink-0">
                All 7+ Sports Cups & Venues
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1 drop-shadow-sm leading-tight">
              All-India Grassroots Cups & Venues
            </h2>
            <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-2xl font-normal">
              Official All-India cups, nearby ground venues, interactive radar maps, and tournament brackets with verified team registration.
            </p>
          </div>

          {/* Header Action Mode Switcher */}
          <div className="flex bg-black/50 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 self-stretch sm:self-auto justify-end gap-1.5 shadow-lg shrink-0 flex-wrap">
            <button
              id="tab-tournaments-explore"
              onClick={() => {
                setActiveTab('explore');
                setViewMode('list');
              }}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 ${
                activeTab === 'explore' && viewMode === 'list'
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black shadow-lg shadow-amber-500/30 border border-amber-300'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Cups ({tournaments.length})
            </button>
            <button
              id="tab-tournaments-map-venues"
              onClick={() => {
                setActiveTab('explore');
                setViewMode('map');
              }}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 ${
                activeTab === 'explore' && viewMode === 'map'
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black shadow-lg shadow-amber-500/30 border border-amber-300'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              Map & Venues ({allAvailableVenues.length})
            </button>
            <button
              id="tab-tournaments-organizer"
              onClick={() => setActiveTab('organizer')}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
                activeTab === 'organizer'
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black shadow-lg shadow-amber-500/30 border border-amber-300'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Plus className="w-4 h-4" />
              Host Cup
            </button>
          </div>
        </div>
      </div>

      {/* Sport Category Filter Strip and Mode Segmented Switch */}
      {activeTab === 'explore' && (
        <div className="mb-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-xs font-black uppercase tracking-wider text-white">
                {viewMode === 'map' ? 'Tournament Locations & Ground Venues' : 'Championship Tournament Categories'}
              </span>
              <span className="text-[10px] text-amber-300/90 font-mono bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                {viewMode === 'map' ? `${allAvailableVenues.length} Venues Active` : `${filteredTournaments.length} Cups Listed`}
              </span>
            </div>

            {/* Segmented View Switcher: List View vs Visual Map & Venues View */}
            <div className="flex bg-[#0E1526] border border-white/15 rounded-2xl p-1 shadow-inner self-start sm:self-auto">
              <button
                type="button"
                id="btn-view-toggle-list"
                onClick={() => setViewMode('list')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Cups List</span>
              </button>
              <button
                type="button"
                id="btn-view-toggle-map"
                onClick={() => setViewMode('map')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Visual Map & Venues</span>
              </button>
            </div>
          </div>

          {/* Sport Filter Chips Strip (in list mode) */}
          {viewMode === 'list' && (
            <div className="flex flex-wrap items-center gap-2 w-full max-w-full">
              {/* Location proximity button */}
              {currentLocation && (
                <button
                  type="button"
                  onClick={() => setLocationFilterActive(!locationFilterActive)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 border shrink-0 cursor-pointer ${
                    locationFilterActive
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black border-amber-300 shadow-md ring-2 ring-amber-400/30'
                      : 'bg-[#0E1526] text-white/80 border-white/15 hover:text-white hover:border-amber-400/40'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>In {currentLocation.district || currentLocation.state}</span>
                </button>
              )}

              {['All', 'Cricket', 'Football', 'Badminton', 'Basketball', 'Hockey', 'Kabaddi', 'Volleyball'].map((sp) => {
                const isSel = selectedSportFilter === sp;
                return (
                  <button
                    key={sp}
                    onClick={() => setSelectedSportFilter(sp)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-1.5 border cursor-pointer active:scale-95 ${
                      isSel
                        ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black font-black border-amber-300 shadow-md shadow-amber-400/30 ring-2 ring-amber-400/30'
                        : 'bg-[#0E1526] text-white/85 border-white/15 hover:text-white hover:border-amber-400/50'
                    }`}
                  >
                    <span className="text-sm">
                      {sp === 'Cricket' && '🏏'}
                      {sp === 'Football' && '⚽'}
                      {sp === 'Badminton' && '🏸'}
                      {sp === 'Basketball' && '🏀'}
                      {sp === 'Hockey' && '🏑'}
                      {sp === 'Kabaddi' && '🤼'}
                      {sp === 'Volleyball' && '🏐'}
                      {sp === 'All' && '🏆'}
                    </span>
                    <span>{sp === 'All' ? 'All Championships' : sp}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'explore' ? (
        viewMode === 'map' ? (
          /* ========================================================================= */
          /* VISUAL MAP PLACEHOLDER VIEW + AVAILABLE GROUND VENUES GRID               */
          /* ========================================================================= */
          <div className="space-y-8 animate-fadeIn">
            {/* 1. VISUAL RADAR MAP PLACEHOLDER FOR TOURNAMENT LOCATIONS & VENUES */}
            <div className="bg-[#0A1124] rounded-3xl border border-amber-400/30 overflow-hidden shadow-2xl relative flex flex-col">
              {/* Map Header Tool Bar */}
              <div className="p-4 sm:p-5 bg-[#0D1630] border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shadow-inner">
                    <Navigation className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        Nearby Tournament Locations & Spatial Radar
                      </span>
                      <span className="text-[10px] font-mono bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded border border-amber-400/30">
                        GPS Active
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A7B3C7] mt-0.5">
                      Visual placeholder map of tournament arenas and grassroots ground venues in{' '}
                      <span className="text-white font-bold">{currentLocation?.formatted || 'India'}</span>
                    </p>
                  </div>
                </div>

                {/* Map Radius and Zoom Controls */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex bg-[#070D1D] p-1 rounded-xl border border-white/10 text-xs">
                    <button
                      type="button"
                      onClick={() => setMapRadius('nearby')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                        mapRadius === 'nearby' ? 'bg-amber-400 text-black shadow-sm' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      15 km Radius
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapRadius('district')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                        mapRadius === 'district' ? 'bg-amber-400 text-black shadow-sm' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      District (50 km)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapRadius('all')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                        mapRadius === 'all' ? 'bg-amber-400 text-black shadow-sm' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      All India Hubs
                    </button>
                  </div>

                  {/* Zoom Controls */}
                  <div className="flex items-center bg-[#070D1D] rounded-xl border border-white/10 p-0.5">
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(1.4, z + 0.15))}
                      className="p-1.5 hover:text-amber-300 text-white/80 transition-colors"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(0.85, z - 0.15))}
                      className="p-1.5 hover:text-amber-300 text-white/80 transition-colors"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMapZoom(1);
                        setSelectedMapPin(null);
                      }}
                      className="p-1.5 hover:text-amber-300 text-white/80 transition-colors border-l border-white/10"
                      title="Reset View"
                    >
                      <Locate className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* TACTICAL MAP BLUEPRINT CANVAS */}
              <div
                className="relative w-full h-[360px] sm:h-[440px] bg-[#070D1D] overflow-hidden select-none transition-all duration-300"
                style={{
                  transform: `scale(${mapZoom})`,
                  transformOrigin: 'center center'
                }}
              >
                {/* Blueprint Coordinate Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,158,11,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.07)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                {/* Subtle Radial Radar Scan Gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.12)_0%,rgba(10,17,36,0.6)_60%,rgba(6,11,24,0.95)_100%)] pointer-events-none"></div>

                {/* Concentric Distance Rings (15km, 30km, 50km) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-amber-400/20 pointer-events-none flex items-center justify-center">
                  <span className="text-[9px] font-mono text-amber-300/50 absolute top-1 right-8">15 KM</span>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-amber-400/15 pointer-events-none flex items-center justify-center">
                  <span className="text-[9px] font-mono text-amber-300/50 absolute top-2 right-16">30 KM</span>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-amber-400/10 pointer-events-none flex items-center justify-center">
                  <span className="text-[9px] font-mono text-amber-300/40 absolute top-4 right-28">50 KM</span>
                </div>

                {/* Crosshairs & Compass Rose */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#0A1124]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px] font-mono text-amber-300">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>N 18°55'48" • E 72°49'38"</span>
                </div>

                <div className="absolute top-4 right-4 z-10 bg-[#0A1124]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px] text-white/80 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>{allAvailableVenues.length} Host Venues Active</span>
                </div>

                {/* Current Location Reticle / Center Hub */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 border-2 border-blue-400 flex items-center justify-center animate-ping"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-400 border border-white shadow-[0_0_12px_rgba(59,130,246,0.9)] absolute top-1.5"></div>
                  <span className="mt-4 px-2 py-0.5 rounded-md bg-black/80 text-[9px] font-black uppercase text-blue-300 border border-blue-400/40 backdrop-blur-sm">
                    {currentLocation?.district || 'Central District'} Hub
                  </span>
                </div>

                {/* Regional Sector Watermarks */}
                <span className="absolute top-16 left-20 text-[9px] font-mono uppercase tracking-widest text-amber-300/30 pointer-events-none">
                  Zone A • North Arena Enclave
                </span>
                <span className="absolute bottom-16 right-20 text-[9px] font-mono uppercase tracking-widest text-amber-300/30 pointer-events-none">
                  Zone B • Coastal Sports Belt
                </span>

                {/* ========================================================= */}
                {/* INTERACTIVE TOURNAMENT PINS ON THE VISUAL MAP             */}
                {/* ========================================================= */}
                {filteredTournaments.map((tour, idx) => {
                  const isSelected = selectedMapPin?.type === 'tournament' && selectedMapPin?.id === tour.id;
                  // Dynamic positions based on index
                  const posX = 24 + ((idx * 31) % 56);
                  const posY = 22 + ((idx * 23) % 52);

                  return (
                    <button
                      key={tour.id}
                      type="button"
                      id={`map-tournament-pin-${tour.id}`}
                      onClick={() =>
                        setSelectedMapPin(isSelected ? null : { type: 'tournament', id: tour.id, item: tour })
                      }
                      className={`absolute z-30 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none ${
                        isSelected ? 'scale-125 z-40' : 'hover:scale-115'
                      }`}
                      style={{ left: `${posX}%`, top: `${posY}%` }}
                    >
                      {/* Pulse Halo */}
                      <span className="absolute -inset-2 rounded-full bg-amber-400/30 animate-ping"></span>

                      {/* Pin Container */}
                      <div className="relative flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-2.5 py-1 rounded-full border-2 border-white shadow-[0_0_18px_rgba(245,158,11,0.8)] font-black text-xs">
                        <span className="text-sm">
                          {tour.sport === 'Cricket' && '🏏'}
                          {tour.sport === 'Football' && '⚽'}
                          {tour.sport === 'Badminton' && '🏸'}
                          {tour.sport === 'Basketball' && '🏀'}
                          {tour.sport === 'Hockey' && '🏑'}
                          {tour.sport === 'Kabaddi' && '🤼'}
                          {tour.sport === 'Volleyball' && '🏐'}
                        </span>
                        <span className="text-[10px] font-black tracking-tight max-w-[80px] sm:max-w-[120px] truncate">
                          {tour.title}
                        </span>
                      </div>

                      {/* City mini-tag */}
                      <span className="block mt-1 text-[8px] font-mono font-bold bg-black/85 text-amber-200 px-1.5 py-0.2 rounded border border-amber-400/30 text-center shadow">
                        📍 {tour.city}
                      </span>
                    </button>
                  );
                })}

                {/* ========================================================= */}
                {/* INTERACTIVE AVAILABLE GROUND VENUE PINS ON MAP            */}
                {/* ========================================================= */}
                {filteredVenues.map((venue) => {
                  const isSelected = selectedMapPin?.type === 'venue' && selectedMapPin?.id === venue.id;

                  return (
                    <button
                      key={venue.id}
                      type="button"
                      id={`map-venue-pin-${venue.id}`}
                      onClick={() =>
                        setSelectedMapPin(isSelected ? null : { type: 'venue', id: venue.id, item: venue })
                      }
                      className={`absolute z-30 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none ${
                        isSelected ? 'scale-125 z-40' : 'hover:scale-115'
                      }`}
                      style={{ left: `${venue.mapCoords.x}%`, top: `${venue.mapCoords.y}%` }}
                    >
                      {/* Pulse halo */}
                      {isSelected && (
                        <span className="absolute -inset-2.5 rounded-full bg-emerald-400/40 animate-ping"></span>
                      )}

                      <div
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-xl text-white font-black text-xs border-2 shadow-lg transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-700 border-white shadow-[0_0_20px_rgba(16,185,129,0.9)] ring-2 ring-emerald-300'
                            : 'bg-[#0E1B33]/90 border-emerald-400/60 text-emerald-200 hover:border-emerald-300'
                        }`}
                      >
                        <Landmark className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        <span className="text-[10px] font-bold tracking-tight max-w-[70px] sm:max-w-[100px] truncate">
                          {venue.name.split(' ')[0]}
                        </span>
                      </div>
                      <span className="block mt-0.5 text-[8px] font-mono text-emerald-300 bg-black/80 px-1 rounded text-center">
                        {venue.city}
                      </span>
                    </button>
                  );
                })}

                {/* FLOATING SELECTED PIN OVERLAY POPUP */}
                {selectedMapPin && (
                  <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 z-50 bg-[#0E1526]/95 backdrop-blur-xl border border-amber-400/50 rounded-2xl p-4 shadow-[0_12px_40px_rgba(0,0,0,0.85)] animate-slide-up">
                    <div className="flex items-start justify-between gap-2 pb-2 border-b border-white/10">
                      <div>
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                          {selectedMapPin.type === 'tournament' ? '🏆 Active Championship Cup' : '🏟️ Verified Host Venue'}
                        </span>
                        <h4 className="text-xs sm:text-sm font-black text-white mt-1 leading-tight line-clamp-1">
                          {selectedMapPin.item.name || selectedMapPin.item.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedMapPin(null)}
                        className="text-white/60 hover:text-white p-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="py-2.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-text-muted text-[11px]">
                        <span>Sport / Surface:</span>
                        <span className="font-bold text-white">
                          {selectedMapPin.item.sport} {selectedMapPin.item.turfType ? `• ${selectedMapPin.item.turfType}` : ''}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-text-muted text-[11px]">
                        <span>Location:</span>
                        <span className="font-bold text-amber-300">
                          📍 {selectedMapPin.item.city}, {selectedMapPin.item.state || 'India'}
                        </span>
                      </div>
                      {selectedMapPin.type === 'tournament' && (
                        <div className="flex items-center justify-between text-text-muted text-[11px]">
                          <span>Prize Pool:</span>
                          <span className="font-black text-emerald-400">{selectedMapPin.item.prizePool}</span>
                        </div>
                      )}
                      {selectedMapPin.type === 'venue' && (
                        <div className="flex items-center justify-between text-text-muted text-[11px]">
                          <span>Spectator Capacity:</span>
                          <span className="font-bold text-white">{selectedMapPin.item.capacity}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex gap-2">
                      {selectedMapPin.type === 'tournament' ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTournament(selectedMapPin.item);
                            setSelectedMapPin(null);
                          }}
                          className="w-full py-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black text-xs rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all"
                        >
                          View Brackets & Register Team →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            handleHostAtVenue(selectedMapPin.item);
                            setSelectedMapPin(null);
                          }}
                          className="w-full py-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black text-xs rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" /> Host Tournament Here
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Map Footer Legend Bar */}
              <div className="p-3 bg-[#0D1630] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A7B3C7]">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>
                    <span className="text-[11px] text-white font-medium">Tournament Locations ({filteredTournaments.length})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-md bg-emerald-500 border border-emerald-300"></span>
                    <span className="text-[11px] text-white font-medium">Available Ground Venues ({filteredVenues.length})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 ring-2 ring-blue-500/40"></span>
                    <span className="text-[11px] text-white font-medium">Your Location Hub</span>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-amber-300/80">
                  Tap any pin to view tournament details or book a host venue
                </span>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* 2. AVAILABLE GROUND VENUES - RESPONSIVE GRID LAYOUT                       */}
            {/* ========================================================================= */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                      Available Tournament Ground Venues
                    </h3>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                      {filteredVenues.length} Ready
                    </span>
                  </div>
                  <p className="text-xs text-[#A7B3C7] mt-1">
                    Grassroots stadiums, astroturfs, and court arenas equipped with floodlights, player dugouts, and tournament infrastructure.
                  </p>
                </div>

                {/* Venue Search Bar */}
                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="w-3.5 h-3.5 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={venueSearchQuery}
                    onChange={(e) => setVenueSearchQuery(e.target.value)}
                    placeholder="Search ground, turf, or city..."
                    className="w-full h-9 pl-9 pr-3 bg-[#0E1526] rounded-xl border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
                  />
                  {venueSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setVenueSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              {/* Venue Sport Filter Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Cricket', 'Football', 'Badminton', 'Basketball', 'Hockey', 'Kabaddi'].map((sp) => {
                  const isSel = selectedVenueSportFilter === sp;
                  return (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSelectedVenueSportFilter(sp)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer active:scale-95 ${
                        isSel
                          ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black border-amber-300 shadow-md ring-2 ring-amber-400/30'
                          : 'bg-[#0E1526] text-white/80 border-white/15 hover:text-white hover:border-amber-400/40'
                      }`}
                    >
                      <span>
                        {sp === 'Cricket' && '🏏'}
                        {sp === 'Football' && '⚽'}
                        {sp === 'Badminton' && '🏸'}
                        {sp === 'Basketball' && '🏀'}
                        {sp === 'Hockey' && '🏑'}
                        {sp === 'Kabaddi' && '🤼'}
                        {sp === 'All' && '🏟️'}
                      </span>
                      <span>{sp === 'All' ? 'All Sports Venues' : sp}</span>
                    </button>
                  );
                })}
              </div>

              {/* THE VENUE GRID LAYOUT */}
              {filteredVenues.length === 0 ? (
                <div className="p-10 text-center bg-[#0E1526] rounded-3xl border border-white/10 space-y-2">
                  <Landmark className="w-10 h-10 text-white/40 mx-auto" />
                  <p className="text-sm font-bold text-white">No ground venues found matching this filter</p>
                  <p className="text-xs text-text-muted">Try clearing the search query or selecting "All Sports Venues".</p>
                  <button
                    type="button"
                    onClick={() => {
                      setVenueSearchQuery('');
                      setSelectedVenueSportFilter('All');
                    }}
                    className="mt-2 px-4 py-2 bg-amber-400 text-black font-bold text-xs rounded-xl"
                  >
                    Reset Venue Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredVenues.map((venue) => (
                    <div
                      key={venue.id}
                      id={`venue-card-${venue.id}`}
                      className="bg-[#0E1526] rounded-3xl border border-white/10 hover:border-amber-400/60 overflow-hidden flex flex-col hover:shadow-[0_14px_36px_rgba(245,158,11,0.22)] transition-all duration-300 group transform hover:-translate-y-1 shadow-lg"
                    >
                      {/* Venue Photo Header */}
                      <div className="h-44 sm:h-48 relative overflow-hidden">
                        <img
                          src={venue.image}
                          alt={venue.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-90"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1526] via-black/30 to-black/20"></div>

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                          <span className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-[10px] font-black px-2.5 py-1 rounded-lg uppercase shadow-md border border-amber-300">
                            {venue.sport}
                          </span>
                          <span className="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-lg border border-white/15 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-red-400" />
                            {venue.city}
                          </span>
                        </div>

                        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs text-amber-400 font-black border border-white/15">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {venue.rating}
                        </div>

                        {/* Capacity and active tournaments banner */}
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                          <span className="bg-emerald-500/90 backdrop-blur font-black px-2.5 py-0.5 rounded-lg text-white shadow text-[10px] flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-white" />
                            Tournament Verified
                          </span>
                          <span className="bg-black/70 backdrop-blur text-[10px] font-mono px-2 py-0.5 rounded-lg border border-white/15">
                            🏟️ {venue.capacity}
                          </span>
                        </div>
                      </div>

                      {/* Venue Content Details */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <h4 className="text-sm sm:text-base font-black text-white leading-tight group-hover:text-amber-400 transition-colors">
                            {venue.name}
                          </h4>
                          <p className="text-xs text-[#A7B3C7] mt-1 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                            <span>{venue.address}</span>
                          </p>

                          {/* Surface / Turf specification */}
                          <div className="mt-2.5 bg-black/40 p-2 rounded-xl border border-white/10 text-xs">
                            <span className="text-[10px] text-text-muted uppercase font-bold block">Surface / Turf</span>
                            <span className="text-white font-medium text-xs line-clamp-1">{venue.turfType}</span>
                          </div>

                          {/* Amenities Chips */}
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {venue.amenities.slice(0, 4).map((amenity, aIdx) => (
                              <span
                                key={aIdx}
                                className="bg-[#141E33] text-[#A7B3C7] text-[10px] font-bold px-2 py-0.5 rounded-md border border-white/10"
                              >
                                {amenity}
                              </span>
                            ))}
                            {venue.amenities.length > 4 && (
                              <span className="text-[10px] text-amber-300 font-bold self-center px-1">
                                +{venue.amenities.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="border-t border-white/10 pt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedMapPin({
                                type: 'venue',
                                id: venue.id,
                                item: venue
                              });
                              // Scroll up to visual map
                              window.scrollTo({ top: 120, behavior: 'smooth' });
                            }}
                            className="px-3 py-2 bg-[#1A2642] hover:bg-[#223358] text-amber-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                            title="Highlight on Map"
                          >
                            <Locate className="w-3.5 h-3.5" />
                            Pin on Map
                          </button>

                          <button
                            type="button"
                            onClick={() => handleHostAtVenue(venue)}
                            className="flex-1 py-2 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black font-black text-xs rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Host Tournament Here
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* STANDARD LIST VIEW: CHAMPIONSHIP TOURNAMENT CARDS                        */
          /* ========================================================================= */
          filteredTournaments.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-10 sm:p-12 text-center bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03] rounded-3xl border border-amber-400/40 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              <Trophy className="w-12 h-12 text-amber-300 mb-3" />
              <p className="text-lg font-black text-white">No tournaments available right now.</p>
              <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm leading-relaxed font-medium">
                Be the first organizer to announce a tournament cup, district championship, or youth league in this region.
              </p>
              <div className="mt-4 flex gap-3 flex-wrap justify-center">
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className="px-5 py-2.5 bg-black/60 hover:bg-black/80 text-amber-300 border border-amber-400/40 rounded-2xl text-xs sm:text-sm font-black shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Compass className="w-4 h-4" /> Explore Ground Venues Map
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('organizer')}
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-black rounded-2xl text-xs sm:text-sm font-black shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Plus className="w-4 h-4" /> Host a Tournament Cup
                </button>
              </div>
            </div>
          ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredTournaments.map((tour) => (
            <div
              key={tour.id}
              id={`tournament-card-${tour.id}`}
              className="bg-[#0E1526] rounded-3xl border border-white/10 hover:border-amber-400/60 transition-all cursor-pointer shadow-lg hover:shadow-[0_14px_36px_rgba(245,158,11,0.25)] overflow-hidden flex flex-col group transform hover:-translate-y-1 duration-300"
              onClick={() => setSelectedTournament(tour)}
            >
              {/* Cover Image: Substantially larger, rich sports photo */}
              <div className="h-48 sm:h-56 relative overflow-hidden">
                <img
                  src={tour.coverImage}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1526] via-black/30 to-black/20"></div>
                
                {/* Badges Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-[11px] font-black uppercase px-3 py-1 rounded-lg shadow-md border border-amber-300">
                    {tour.sport}
                  </span>
                  <span className="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    {tour.city}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-xs font-black px-3 py-1 rounded-xl shadow-lg border border-amber-300/60">
                  Pool: {tour.prizePool}
                </div>

                <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur">
                  📅 {tour.startDate} to {tour.endDate}
                </div>
              </div>

              {/* Card Details: Spacious and detailed */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-text-primary leading-snug group-hover:text-amber-400 transition-colors">
                    {tour.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-2 line-clamp-2 leading-relaxed">
                    {tour.description}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-brand-bg/70 p-2.5 rounded-xl border border-brand-border/60">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-brand-primary" />
                    <div>
                      <span className="text-[10px] text-text-muted block">Slots</span>
                      <strong className="text-white text-xs">{tour.registeredTeamsCount} / {tour.maxTeams} Teams</strong>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-[10px] text-text-muted block">Entry Fee</span>
                      <strong className="text-white text-xs">₹{tour.entryFee} / squad</strong>
                    </div>
                  </div>
                </div>

                {/* Card Action Footprint */}
                <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs">
                  <span className="text-amber-400 font-bold flex items-center gap-1 text-[11px]">
                    <Trophy className="w-3.5 h-3.5" />
                    Scout Observed
                  </span>
                  <span className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-black px-3.5 py-1.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1">
                    Open Brackets & Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    )
  ) : (
        /* ORGANIZER CREATOR TOOLS */
        <form onSubmit={handleSubmit} className="bg-brand-card rounded-2xl p-4 border border-brand-border space-y-4">
          {formError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs font-bold">
              {formError}
            </div>
          )}
          <div className="flex items-center gap-2 pb-2 border-b border-brand-border">
            <Trophy className="w-5 h-5 text-brand-primary" />
            <div>
              <h3 className="text-sm font-bold text-text-primary">Host a New Tournament</h3>
              <p className="text-[10px] text-text-muted">Direct automatic sync into active tournament dashboard</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Tournament Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Pune Monsoon Kabaddi Masters"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-10 px-3.5 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Sport *</label>
                <select
                  value={sport}
                  onChange={(e) => setSport(e.target.value as SportType)}
                  className="w-full h-10 px-2 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                >
                  {sportsList.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">State / UT *</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full h-10 px-2 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                >
                  {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                    <option key={st.name} value={st.name}>{st.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">District / City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pune, Giridih..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-10 px-3.5 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Venue Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Shiv Chhatrapati Sports Complex"
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  className="w-full h-10 px-3.5 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Full Venue Address</label>
                <input
                  type="text"
                  placeholder="e.g. Balewadi, Pune - 411045"
                  value={venueAddress}
                  onChange={(e) => setVenueAddress(e.target.value)}
                  className="w-full h-10 px-3.5 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Start Date *</label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">End Date *</label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Entry Fee (₹)</label>
                <input
                  type="number"
                  placeholder="1000"
                  value={entryFee}
                  onChange={(e) => setEntryFee(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Prize Pool Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ₹50,000 + Medals"
                  value={prizePool}
                  onChange={(e) => setPrizePool(e.target.value)}
                  className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Max Teams allowed</label>
              <input
                type="number"
                value={maxTeams}
                onChange={(e) => setMaxTeams(e.target.value)}
                className="w-full h-10 px-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Short Description / Rules</label>
              <textarea
                rows={3}
                placeholder="Rules, match times, court specifications..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 bg-brand-bg rounded-xl border border-brand-border text-xs focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            id="btn-create-tournament"
            className="w-full h-12 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black font-black text-sm rounded-2xl shadow-xl shadow-amber-500/25 hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <Trophy className="w-4 h-4 fill-black text-black" />
            Publish Championship Tournament
          </button>
        </form>
      )}

      {/* DETAILED BRACKETS & INFO DRAWER MODAL - EXPANDED LARGE SCREEN SIZE */}
      {selectedTournament && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-brand-bg border sm:border-brand-border w-full max-w-4xl max-h-[92vh] sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl animate-slide-up">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-brand-border flex justify-between items-center bg-brand-card shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-brand-primary text-white px-2 py-0.5 rounded">
                      {selectedTournament.sport}
                    </span>
                    <span className="text-xs text-text-muted">Championship Dossier</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-text-primary truncate max-w-md">{selectedTournament.title}</h3>
                </div>
              </div>
              <button
                id="close-tournament-modal"
                onClick={() => setSelectedTournament(null)}
                className="w-9 h-9 rounded-full bg-brand-border flex items-center justify-center text-white hover:bg-brand-primary/20 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              
              {/* Quick Info Block: Large Photo Banner */}
              <div className="relative rounded-2xl overflow-hidden h-52 sm:h-64 flex flex-col justify-end p-5 shadow-inner">
                <img
                  src={selectedTournament.coverImage}
                  className="absolute inset-0 w-full h-full object-cover brightness-75 scale-100 hover:scale-105 transition-all duration-700"
                  alt={selectedTournament.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-black/40 to-transparent"></div>
                <div className="relative z-10 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider bg-brand-primary px-3 py-1 rounded-lg text-white shadow-md">
                      {selectedTournament.sport} Tournament
                    </span>
                    <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-lg bg-emerald-500 text-white shadow-md">
                      Prize Pool: {selectedTournament.prizePool}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-black leading-tight text-white drop-shadow-md">
                    {selectedTournament.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-text-secondary drop-shadow">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-red-400" /> {selectedTournament.city}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-brand-primary" /> {selectedTournament.startDate} to {selectedTournament.endDate}</span>
                  </div>
                </div>
              </div>

              {/* Tournament Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-brand-card p-3.5 rounded-2xl border border-brand-border">
                  <span className="text-[10px] font-bold text-text-muted uppercase">Grand Prize Pool</span>
                  <p className="text-sm font-black text-emerald-400 mt-1">{selectedTournament.prizePool}</p>
                </div>
                <div className="bg-brand-card p-3.5 rounded-2xl border border-brand-border">
                  <span className="text-[10px] font-bold text-text-muted uppercase">Team Slots</span>
                  <p className="text-sm font-bold text-text-primary mt-1 flex items-center gap-1">
                    <Users className="w-4 h-4 text-brand-primary" />
                    {selectedTournament.registeredTeamsCount} / {selectedTournament.maxTeams} Teams
                  </p>
                </div>
                <div className="bg-brand-card p-3.5 rounded-2xl border border-brand-border">
                  <span className="text-[10px] font-bold text-text-muted uppercase">Location & City</span>
                  <p className="text-sm font-bold text-text-primary mt-1 flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-brand-primary" />
                    {selectedTournament.city}
                  </p>
                </div>
                <div className="bg-brand-card p-3.5 rounded-2xl border border-brand-border">
                  <span className="text-[10px] font-bold text-text-muted uppercase">Registration Fee</span>
                  <p className="text-sm font-bold text-text-primary mt-1">₹{selectedTournament.entryFee} Per Team</p>
                </div>
              </div>

              {/* Tournament Fixtures & Brackets: Spacious Multi-Column Bracket */}
              <div className="bg-brand-card p-5 rounded-2xl border border-brand-border">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-text-primary uppercase tracking-wide flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-amber-400" />
                      Championship Brackets & Knockout Draw
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5">Real-time match progression with official scores</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2.5 py-1 bg-brand-primary/10 text-brand-primary border border-brand-primary/30 rounded-full">
                    {selectedTournament.sport} Rules
                  </span>
                </div>
                
                {selectedTournament.bracket && selectedTournament.bracket.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedTournament.bracket.map((round, rIdx) => (
                      <div key={rIdx} className="bg-brand-bg/60 p-4 rounded-2xl border border-brand-border/60 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-brand-border/40">
                          <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                            {round.round}
                          </span>
                          <span className="text-[10px] text-text-muted font-mono">Knockout Stage</span>
                        </div>
                        
                        <div className="space-y-3">
                          {round.matches.map((m, mIdx) => (
                            <div key={mIdx} className="bg-brand-card p-3 rounded-xl border border-brand-border hover:border-brand-primary/40 transition-all flex flex-col gap-2">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-bold text-text-primary flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                  {m.teamA}
                                </span>
                                <span className="font-mono text-brand-primary font-black text-sm px-2 py-0.5 bg-brand-bg rounded">
                                  {m.scoreA !== undefined ? m.scoreA : '-'}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-bold text-text-primary flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                  {m.teamB}
                                </span>
                                <span className="font-mono text-brand-primary font-black text-sm px-2 py-0.5 bg-brand-bg rounded">
                                  {m.scoreB !== undefined ? m.scoreB : '-'}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-[10px] text-text-muted border-t border-brand-border/40 pt-1.5 mt-0.5">
                                <span className="flex items-center gap-1">
                                  Status: <strong className="text-white">{m.status}</strong>
                                </span>
                                {m.status === 'Completed' ? (
                                  <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">✓ Completed</span>
                                ) : (
                                  <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded">Scheduled</span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted">Brackets will be drawn once the 16 slots are completely registered.</p>
                )}
              </div>

              {/* Description & Rules */}
              <div className="bg-brand-card p-5 rounded-2xl border border-brand-border">
                <span className="text-xs font-black text-text-primary uppercase tracking-wide block mb-2">Tournament Description & Format</span>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{selectedTournament.description}</p>
                
                {selectedTournament.sponsors && selectedTournament.sponsors.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-brand-border/60">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-2">Official Partners & Sponsors</span>
                    <div className="flex gap-2 flex-wrap">
                      {selectedTournament.sponsors.map((sp, sIdx) => (
                        <span key={sIdx} className="bg-brand-bg px-3 py-1.5 rounded-xl text-xs font-bold text-text-secondary border border-brand-border flex items-center gap-1">
                          🏆 {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* CTA */}
              <button
                id={`btn-reg-modal-${selectedTournament.id}`}
                onClick={() => {
                  alert(`Successfully registered for ${selectedTournament.title}! Your team registration has been submitted to the tournament organizer.`);
                  setSelectedTournament(null);
                }}
                className="w-full h-13 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black font-black text-sm rounded-2xl shadow-xl shadow-amber-500/30 hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Trophy className="w-5 h-5 fill-black text-black" />
                Register Team & Enter Championship Draw ({selectedTournament.entryFee === 0 ? 'Free Entry' : `Entry Fee: ₹${selectedTournament.entryFee}`})
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
