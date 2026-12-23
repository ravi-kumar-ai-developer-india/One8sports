import React, { useState } from 'react';
import { Ground, SportType } from '../types';
import { Search, MapPin, Star, Calendar, Clock, ChevronRight, X, Users, Compass, CheckCircle, Camera, Sparkles, ShieldCheck, Flame, Plus } from 'lucide-react';
import { SelectedLocation, ALL_INDIAN_STATES_AND_UTS } from '../data/indiaLocations';

interface BookingsProps {
  grounds: Ground[];
  onBookGround: (booking: { id: string; groundName: string; sport: SportType; city: string; price: number; date: string; slot: string; type: 'Play a Match' | 'Book a Team' }) => void;
  onAddGround?: (ground: Ground) => void;
  currentLocation?: SelectedLocation;
}

export default function MobileBookings({ grounds, onBookGround, onAddGround, currentLocation }: BookingsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const [locationFilterActive, setLocationFilterActive] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [bookingType, setBookingType] = useState<'Play a Match' | 'Book a Team'>('Play a Match');

  // Ground Registration State
  const [showAddGround, setShowAddGround] = useState(false);
  const [newGroundName, setNewGroundName] = useState('');
  const [newGroundSport, setNewGroundSport] = useState<SportType>('Football');
  const [newGroundState, setNewGroundState] = useState(currentLocation?.state || 'Maharashtra');
  const [newGroundCity, setNewGroundCity] = useState(currentLocation?.district || '');
  const [newGroundAddress, setNewGroundAddress] = useState('');
  const [newGroundPrice, setNewGroundPrice] = useState('1200');
  const [newGroundTurf, setNewGroundTurf] = useState('FIFA Grade Monofilament Turf');

  // Ground Selection & Calendar states
  const [selectedGround, setSelectedGround] = useState<Ground | null>(null);
  const [modalActivePhoto, setModalActivePhoto] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('2026-07-10');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [slotError, setSlotError] = useState<string | null>(null);
  
  // Reservation states (No fake payment gateway)
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const sports = ['All', 'Cricket', 'Football', 'Badminton', 'Basketball', 'Hockey', 'Kabaddi', 'Volleyball', 'Tennis', 'Athletics'];
  const dates = [
    { label: 'Today', value: '2026-07-10', day: 'Fri' },
    { label: 'Tomorrow', value: '2026-07-11', day: 'Sat' },
    { label: 'Sun', value: '2026-07-12', day: 'Sun' },
    { label: 'Mon', value: '2026-07-13', day: 'Mon' },
    { label: 'Tue', value: '2026-07-14', day: 'Tue' }
  ];

  const filteredGrounds = grounds.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSport = selectedSport === 'All' || g.sport === selectedSport;
    const matchesLocation = !locationFilterActive || !currentLocation ||
      (g.state && g.state.toLowerCase() === currentLocation.state.toLowerCase()) ||
      (g.city && g.city.toLowerCase() === currentLocation.district.toLowerCase());
    return matchesSearch && matchesSport && matchesLocation;
  });

  const handleOpenBooking = (ground: Ground) => {
    setSelectedGround(ground);
    setSelectedSlot('');
    setSlotError(null);
    setModalActivePhoto(ground.image);
    setBookingSuccess(false);
  };

  const handleConfirmReservation = () => {
    if (!selectedGround) return;
    if (!selectedSlot) {
      setSlotError('Please select an available time slot above.');
      return;
    }
    setSlotError(null);
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setBookingSuccess(true);
      
      // Save confirmed ground reservation
      onBookGround({
        id: `bkg-${Date.now()}`,
        groundName: selectedGround.name,
        sport: selectedGround.sport,
        city: selectedGround.city,
        price: selectedGround.pricePerHour,
        date: selectedDate,
        slot: selectedSlot,
        type: bookingType
      });
    }, 400);
  };

  const handleRegisterGround = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroundName.trim() || !newGroundCity.trim()) return;

    const newG: Ground = {
      id: `gnd-${Date.now()}`,
      name: newGroundName.trim(),
      sport: newGroundSport,
      city: newGroundCity.trim(),
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop',
      turfType: newGroundTurf.trim() || 'Synthetic Turf',
      rating: 5.0,
      pricePerHour: parseInt(newGroundPrice) || 1000,
      slots: ['06:00 AM', '07:30 AM', '09:00 AM', '04:00 PM', '05:30 PM', '07:00 PM', '08:30 PM'],
      amenities: ['Floodlights', 'Changing Rooms', 'Drinking Water', 'Parking']
    };

    if (onAddGround) {
      onAddGround(newG);
    }

    setNewGroundName('');
    setNewGroundCity('');
    setShowAddGround(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-5 pb-28 select-none max-w-7xl mx-auto w-full">
      {/* Page Header Banner Card in Vibrant Green Gradient matching Home Quick Action */}
      <div
        id="find-grounds-banner"
        className="bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622] p-6 sm:p-7 rounded-3xl border border-emerald-400/40 shadow-[0_16px_45px_rgba(16,185,129,0.28)] relative transition-all duration-300 mb-6 w-full max-w-full min-w-0 box-border"
        style={{ height: 'auto', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}
      >
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-black uppercase tracking-wider text-white bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm shrink-0">
                <Compass className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                Find Grounds & Turfs
              </span>
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 shrink-0">
                All Sports Venues
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1 drop-shadow-sm leading-tight">
              Ground & Court Bookings
            </h2>
            <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-2xl font-normal">
              Find verified astro-turfs, wooden courts, mud dangals, and box cricket pitches across India with instant confirmation.
            </p>
          </div>
          <button
            type="button"
            id="btn-list-ground"
            onClick={() => setShowAddGround(true)}
            className="px-5 py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl active:scale-95 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Plus className="w-4 h-4 text-emerald-900" /> List Your Ground
          </button>
        </div>
      </div>

      {/* Main Flow Type Toggle */}
      <div className="flex bg-[#0E1526]/90 border border-white/10 rounded-2xl p-1.5 mb-5 shadow-md">
        <button
          id="btn-toggle-play-match"
          onClick={() => setBookingType('Play a Match')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all duration-300 text-center cursor-pointer active:scale-95 ${
            bookingType === 'Play a Match'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-500/30 border border-emerald-400'
              : 'text-white/70 hover:text-white'
          }`}
        >
          ⚽ Play a Match
        </button>
        <button
          id="btn-toggle-book-team"
          onClick={() => setBookingType('Book a Team')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all duration-300 text-center cursor-pointer active:scale-95 ${
            bookingType === 'Book a Team'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-500/30 border border-emerald-400'
              : 'text-white/70 hover:text-white'
          }`}
        >
          🛡️ Book as a Team
        </button>
      </div>

      {/* Search & Toggle row */}
      <div className="flex gap-2.5 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <input
            type="text"
            id="ground-search"
            placeholder="Search grounds, clubs, turfs by name, sport, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-[#0E1526] rounded-2xl border border-white/15 text-white text-xs sm:text-sm placeholder-white/50 focus:outline-none focus:border-emerald-400 transition-all font-medium"
          />
        </div>
        <button
          id="btn-map-list-toggle"
          onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
          className="w-11 h-11 bg-[#0E1526] border border-white/15 hover:border-emerald-400/50 rounded-2xl flex items-center justify-center text-emerald-400 active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
          title={viewMode === 'list' ? 'Switch to Map View' : 'Switch to List View'}
        >
          {viewMode === 'list' ? <Compass className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
        </button>
      </div>

      {/* Sport Category Filters - Clearly Shows All Sports Names with Responsive Wrapping */}
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Filter by Sport ({sports.length} Sports Venues)
          </span>
          <span className="text-[10px] text-emerald-300/80 font-mono">
            {filteredGrounds.length} Grounds Available
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full max-w-full">
          {sports.map((sport) => {
            const isSel = selectedSport === sport;
            return (
              <button
                key={sport}
                id={`filter-ground-sport-${sport.toLowerCase()}`}
                onClick={() => setSelectedSport(sport)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 border cursor-pointer active:scale-95 ${
                  isSel
                    ? 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white border-emerald-300 shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400/30'
                    : 'bg-[#0E1526] text-white/85 border-white/15 hover:text-white hover:border-emerald-400/50'
                }`}
              >
                <span className="text-sm">
                  {sport === 'Cricket' && '🏏'}
                  {sport === 'Football' && '⚽'}
                  {sport === 'Badminton' && '🏸'}
                  {sport === 'Basketball' && '🏀'}
                  {sport === 'Hockey' && '🏑'}
                  {sport === 'Kabaddi' && '🤼'}
                  {sport === 'Volleyball' && '🏐'}
                  {sport === 'Tennis' && '🎾'}
                  {sport === 'Athletics' && '🏃'}
                  {sport === 'All' && '🏟️'}
                </span>
                <span>{sport === 'All' ? 'All Venues' : sport}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER VIEW MODE */}
      {viewMode === 'map' ? (
        /* SCHEMATIC GRAPHICAL turf map */
        <div className="bg-brand-card rounded-2xl p-4 border border-brand-border text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="relative w-full h-48 bg-brand-bg rounded-xl border border-brand-border overflow-hidden mb-4">
            {/* Interactive Grid Map Blueprint Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#232326_1px,transparent_1px),linear-gradient(to_bottom,#232326_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>
            
            {/* Turf locations */}
            {filteredGrounds.map((g, idx) => (
              <button
                key={g.id}
                id={`map-pin-${g.id}`}
                onClick={() => handleOpenBooking(g)}
                className="absolute p-1 bg-brand-primary text-white rounded-full border-2 border-brand-card shadow-lg hover:scale-110 active:scale-95 transition-all text-xs flex items-center gap-1 font-bold animate-pulse"
                style={{
                  top: `${25 + idx * 20}%`,
                  left: `${15 + idx * 22}%`
                }}
              >
                📍
                <span className="text-[9px] bg-brand-card text-text-primary px-1 rounded">{g.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
          <span className="text-xs text-brand-primary font-bold">Interactive Turf Map</span>
          <p className="text-[10px] text-text-muted mt-1">Tap a pin to book instant slots at that turf.</p>
        </div>
      ) : (
        /* LIST VIEW: RICH PICTURE CARDS WITH GALLERY STRIP */
        filteredGrounds.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-10 sm:p-12 text-center bg-gradient-to-br from-[#0F5132] via-[#146C43] to-[#0A3622] rounded-3xl border border-emerald-400/40 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <MapPin className="w-12 h-12 text-white mb-3" />
            <p className="text-lg font-black text-white">No ground facilities listed yet</p>
            <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm leading-relaxed font-medium">
              Are you a turf owner or arena manager? Register your astro-turf, wooden badminton court, or box nets.
            </p>
            <button
              type="button"
              onClick={() => setShowAddGround(true)}
              className="mt-4 px-5 py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 rounded-2xl text-xs sm:text-sm font-black shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" /> Register Sports Ground
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGrounds.map((g) => (
            <div
              key={g.id}
              id={`ground-card-${g.id}`}
              className="bg-[#0E1526] rounded-3xl border border-white/10 hover:border-emerald-400/50 overflow-hidden flex flex-col hover:shadow-[0_12px_36px_rgba(16,185,129,0.22)] transition-all cursor-pointer shadow-lg group transform hover:-translate-y-1 duration-300"
              onClick={() => handleOpenBooking(g)}
            >
              {/* Full-Width Large Photo Header */}
              <div className="h-44 sm:h-52 relative overflow-hidden">
                <img
                  src={g.image}
                  alt={g.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1526] via-black/30 to-black/20"></div>

                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase shadow-md border border-white/20">
                    {g.sport}
                  </span>
                  <span className="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    {g.city}
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs text-amber-400 font-black border border-white/10">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {g.rating}
                </div>

                {/* Price and photo count banner */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-emerald-500/90 backdrop-blur font-black px-2.5 py-0.5 rounded-lg text-white shadow text-[11px]">
                    ₹{g.pricePerHour}/hr
                  </span>
                  <span className="bg-black/70 backdrop-blur text-[10px] font-mono px-2 py-0.5 rounded-lg flex items-center gap-1 border border-white/15">
                    <Camera className="w-3 h-3 text-emerald-300" />
                    {(g.galleryImages?.length || 1) + 1} Venue Photos
                  </span>
                </div>
              </div>

              {/* Main Content Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="text-sm sm:text-base font-black text-white leading-tight group-hover:text-emerald-400 transition-colors">
                    {g.name}
                  </h4>
                  {g.turfType && (
                    <span className="text-[10px] text-emerald-300 font-bold bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-lg inline-block mt-1">
                      🌿 {g.turfType}
                    </span>
                  )}
                </div>

                {/* Photo Gallery Thumbnail Strip */}
                {g.galleryImages && g.galleryImages.length > 0 && (
                  <div className="flex items-center gap-2 pt-1">
                    {g.galleryImages.slice(0, 3).map((imgUrl, pIdx) => (
                      <div
                        key={pIdx}
                        className="w-16 h-11 rounded-lg overflow-hidden border border-white/15 hover:border-emerald-400 shrink-0 relative"
                      >
                        <img
                          src={imgUrl}
                          alt="Venue angle"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                    <div className="text-[9px] font-mono text-white/60 pl-1">
                      Verified Pitch
                    </div>
                  </div>
                )}

                {/* Amenities Badges */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {g.amenities.slice(0, 3).map((am, aIdx) => (
                    <span key={aIdx} className="bg-black/40 px-2 py-0.5 rounded-md text-[9px] font-bold text-white/80 border border-white/10">
                      ✓ {am}
                    </span>
                  ))}
                  {g.amenities.length > 3 && (
                    <span className="text-[9px] text-white/60 px-1 py-0.5">
                      +{g.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Row */}
                <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Instant Slots Available
                  </span>
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold px-3.5 py-1.5 rounded-xl transition-all shadow-md active:scale-95">
                    Book Slots →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        )
      )}

      {/* BOOKING CALENDAR & SLOT DRAWER MODAL */}
      {selectedGround && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 flex flex-col justify-end">
          <div className="bg-brand-bg border-t border-brand-border max-h-[90%] rounded-t-3xl flex flex-col overflow-hidden animate-slide-up">
            
            {/* Modal Header */}
            <div className="p-4 border-b border-brand-border flex justify-between items-center bg-brand-card">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-primary" />
                <div>
                  <span className="text-xs text-text-muted block font-bold uppercase">{selectedGround.sport} Turf Booking</span>
                  <span className="text-sm font-bold text-text-primary truncate block max-w-[200px]">{selectedGround.name}</span>
                </div>
              </div>
              <button
                id="close-booking-modal"
                onClick={() => setSelectedGround(null)}
                className="w-8 h-8 rounded-full bg-brand-border flex items-center justify-center text-white hover:bg-brand-primary/20 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              
              {!bookingSuccess ? (
                <>
                  {/* Turf Photo Showcase Banner */}
                  <div className="space-y-2">
                    <div className="relative rounded-2xl overflow-hidden h-44 sm:h-52 border border-brand-border shadow-md">
                      <img
                        src={modalActivePhoto || selectedGround.image}
                        alt={selectedGround.name}
                        className="w-full h-full object-cover transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-black/20 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                        <span className="bg-brand-primary text-white text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase">
                          {selectedGround.sport} Turf
                        </span>
                        <span className="bg-black/60 backdrop-blur text-[10px] font-mono px-2 py-0.5 rounded-md">
                          📍 {selectedGround.city}
                        </span>
                      </div>
                    </div>

                    {/* Gallery Thumbnails */}
                    {selectedGround.galleryImages && selectedGround.galleryImages.length > 0 && (
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                        {[selectedGround.image, ...selectedGround.galleryImages].map((imgUrl, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setModalActivePhoto(imgUrl)}
                            className={`w-14 h-11 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                              (modalActivePhoto || selectedGround.image) === imgUrl
                                ? 'border-brand-primary scale-105 shadow-md'
                                : 'border-brand-border/60 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img src={imgUrl} alt="angle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Calendar Dates horizontal scroll */}
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Select Date</label>
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                      {dates.map((d) => (
                        <button
                          key={d.value}
                          id={`date-btn-${d.value}`}
                          onClick={() => setSelectedDate(d.value)}
                          className={`flex flex-col items-center justify-center p-2.5 w-14 rounded-xl border transition-all shrink-0 ${
                            selectedDate === d.value
                              ? 'bg-brand-primary border-brand-primary text-white shadow-md'
                              : 'bg-brand-card border-brand-border text-text-secondary hover:border-brand-primary/40'
                          }`}
                        >
                          <span className="text-[10px] uppercase font-bold">{d.day}</span>
                          <span className="text-xs font-black mt-1">{d.value.split('-')[2]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Available Slots Grid */}
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Select Time Slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedGround.slots.map((slot) => (
                        <button
                          key={slot}
                          id={`slot-btn-${slot.replace(/[^a-zA-Z0-9]/g, '')}`}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2 px-1 rounded-xl text-[11px] font-bold border transition-all text-center flex items-center justify-center gap-1.5 ${
                            selectedSlot === slot
                              ? 'bg-brand-primary border-brand-primary text-white shadow-md'
                              : 'bg-brand-card border-brand-border text-text-secondary hover:border-brand-primary/40'
                          }`}
                        >
                          <Clock className="w-3 h-3 opacity-80" />
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="bg-brand-card p-3 rounded-xl border border-brand-border">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-2">Turf Amenities Included</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedGround.amenities.map((am) => (
                        <span key={am} className="bg-brand-bg px-2 py-1 rounded-lg text-[10px] font-bold text-text-secondary border border-brand-border">
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Find Players (Social integration helper) */}
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-white uppercase tracking-wider block">Running short of players?</span>
                      <p className="text-[10px] text-emerald-300 mt-0.5">Toggle to auto-invite local members for a split-bill game!</p>
                    </div>
                    <button
                      id="btn-bookings-find-players"
                      onClick={() => alert('Coaches & players around your location notified! They can now request to join this match.')}
                      className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-md transition-all flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
                    >
                      <Users className="w-3 h-3" />
                      Find Players
                    </button>
                  </div>

                  {/* Reservation rate specs and Direct Confirmation */}
                  <div className="border-t border-white/10 pt-3 mt-4 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/70">Venue Slot Rate ({bookingType})</span>
                      <span className="font-bold text-white">₹{selectedGround.pricePerHour}/hr</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/70">Slot Policy</span>
                      <span className="font-medium text-emerald-300">Direct Venue Reservation</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-t border-white/10 pt-2 font-bold">
                      <span className="text-white">Selected Slot</span>
                      <span className="text-emerald-400 font-black">{selectedSlot || 'Select an open slot'}</span>
                    </div>

                    <button
                      id="btn-confirm-slot-reservation"
                      type="button"
                      onClick={handleConfirmReservation}
                      disabled={!selectedSlot || isProcessing}
                      className={`w-full h-12 text-white font-black text-sm rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-98 ${
                        selectedSlot && !isProcessing
                          ? 'bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 shadow-emerald-500/30 hover:brightness-105 cursor-pointer'
                          : 'bg-white/10 text-white/40 border border-white/10 cursor-not-allowed'
                      }`}
                    >
                      <CheckCircle className="w-4 h-4" />
                      {isProcessing ? 'Reserving Slot...' : 'Confirm Slot Reservation'}
                    </button>
                  </div>
                </>
              ) : (
                /* SUCCESS TICKET PREVIEW */
                <div className="flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce" />
                  <div>
                    <h3 className="text-base font-black text-white">Booking Confirmed!</h3>
                    <p className="text-xs text-text-muted mt-1">Your slot at {selectedGround.name} is fully locked.</p>
                  </div>

                  {/* Digital Pass Receipt */}
                  <div className="bg-brand-card p-4 rounded-2xl border-2 border-dashed border-brand-border w-full text-left space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-brand-bg rounded-bl-full border-l border-b border-brand-border"></div>
                    <div className="flex justify-between text-xs border-b border-brand-border/60 pb-2">
                      <span className="text-text-muted">Ticket ID</span>
                      <span className="font-mono font-bold text-text-primary">O8-BK-{Date.now().toString().slice(-6)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] text-text-muted uppercase block">Date</span>
                        <span className="font-bold text-text-primary">{selectedDate}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted uppercase block">Time Slot</span>
                        <span className="font-bold text-text-primary">{selectedSlot}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted uppercase block">Turf Court</span>
                        <span className="font-bold text-text-primary">{selectedGround.name.split(' ')[0]}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted uppercase block">Booking Type</span>
                        <span className="font-bold text-brand-primary">{bookingType}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    id="btn-booking-done-dismiss"
                    onClick={() => {
                      setSelectedGround(null);
                      setBookingSuccess(false);
                    }}
                    className="w-full h-12 bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white font-black text-sm rounded-2xl shadow-xl shadow-emerald-500/25 hover:brightness-105 transition-all cursor-pointer active:scale-98"
                  >
                    Done & Return to Venues
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* REGISTER GROUND / TURF MODAL */}
      {showAddGround && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleRegisterGround}
            className="bg-brand-card border border-brand-border rounded-2xl p-5 max-w-md w-full space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center pb-2 border-b border-brand-border">
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-primary" /> Register Sports Ground / Arena
              </h3>
              <button
                type="button"
                onClick={() => setShowAddGround(false)}
                className="text-text-muted hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Ground / Facility Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Phoenix Turf Arena"
                  value={newGroundName}
                  onChange={(e) => setNewGroundName(e.target.value)}
                  className="w-full h-9 bg-brand-bg border border-brand-border rounded-xl px-3 text-xs text-white placeholder:text-text-muted"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Primary Sport</label>
                  <select
                    value={newGroundSport}
                    onChange={(e) => setNewGroundSport(e.target.value as SportType)}
                    className="w-full h-9 bg-brand-bg border border-brand-border rounded-xl px-3 text-xs text-white"
                  >
                    {sports.filter((s) => s !== 'All').map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">City / Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru"
                    value={newGroundCity}
                    onChange={(e) => setNewGroundCity(e.target.value)}
                    className="w-full h-9 bg-brand-bg border border-brand-border rounded-xl px-3 text-xs text-white placeholder:text-text-muted"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Price per Hour (₹)</label>
                  <input
                    type="number"
                    value={newGroundPrice}
                    onChange={(e) => setNewGroundPrice(e.target.value)}
                    className="w-full h-9 bg-brand-bg border border-brand-border rounded-xl px-3 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Turf Surface</label>
                  <input
                    type="text"
                    value={newGroundTurf}
                    onChange={(e) => setNewGroundTurf(e.target.value)}
                    className="w-full h-9 bg-brand-bg border border-brand-border rounded-xl px-3 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-brand-border">
              <button
                type="button"
                onClick={() => setShowAddGround(false)}
                className="flex-1 py-2 bg-brand-bg border border-brand-border text-text-muted hover:text-white rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/25 transition-all cursor-pointer active:scale-95"
              >
                Publish Ground Listing
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
