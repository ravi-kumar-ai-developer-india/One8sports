import React, { useState } from 'react';
import { Coach, PlayingLevel, SportType } from '../types';
import {
  Users,
  Award,
  Calendar,
  Clock,
  Plus,
  CheckCircle,
  Video,
  Send,
  Star,
  MapPin,
  X,
  UserCheck,
  ShieldCheck
} from 'lucide-react';

import { SelectedLocation, ALL_INDIAN_STATES_AND_UTS } from '../data/indiaLocations';

interface CoachLiveProps {
  coaches: Coach[];
  onAddCoach?: (coach: Coach) => void;
  currentLocation?: SelectedLocation;
}

export default function MobileCoachLive({ coaches, onAddCoach, currentLocation }: CoachLiveProps) {
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [locationFilterActive, setLocationFilterActive] = useState<boolean>(false);
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  // Coach booking modal
  const [bookingTime, setBookingTime] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-10-20');
  const [isBooked, setIsBooked] = useState(false);

  // Register coach modal
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [coachName, setCoachName] = useState('');
  const [coachSport, setCoachSport] = useState<SportType>('Cricket');
  const [coachCity, setCoachCity] = useState(currentLocation?.district || '');
  const [coachState, setCoachState] = useState(currentLocation?.state || 'Maharashtra');
  const [coachLevel, setCoachLevel] = useState<PlayingLevel>('District');
  const [coachExp, setCoachExp] = useState('5 Yrs');
  const [coachBio, setCoachBio] = useState('');

  // Video submission modal
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [drillUrl, setDrillUrl] = useState('');
  const [drillNotes, setDrillNotes] = useState('');
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const sportsFilter = ['All', 'Cricket', 'Football', 'Hockey', 'Badminton', 'Kabaddi', 'Basketball', 'Volleyball'];
  const levelFilter = ['All', 'International', 'National', 'State', 'District'];

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const filteredCoaches = coaches.filter((c) => {
    const matchesSport = selectedSport === 'All' || c.sport.toLowerCase() === selectedSport.toLowerCase();
    const matchesLevel = selectedLevel === 'All' || c.coachingLevel === selectedLevel;
    const matchesLocation = !locationFilterActive || !currentLocation ||
      (c.state && c.state.toLowerCase() === currentLocation.state.toLowerCase()) ||
      (c.district && c.district.toLowerCase() === currentLocation.district.toLowerCase());
    return matchesSport && matchesLevel && matchesLocation;
  });

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTime) {
      showToast('Please select a preferred time slot.');
      return;
    }
    setIsBooked(true);
    showToast(`Mentorship session requested with ${selectedCoach?.name}!`);
    setTimeout(() => {
      setSelectedCoach(null);
      setIsBooked(false);
      setBookingTime('');
    }, 1500);
  };

  const handleRegisterCoach = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachName.trim() || !coachCity.trim()) {
      showToast('Please fill in coach name and city.');
      return;
    }

    const newCoach: Coach = {
      id: `coh-${Date.now()}`,
      name: coachName.trim(),
      sport: coachSport,
      avatarUrl: '', // Neutral avatar representation without stock photos
      roleTitle: `${coachLevel} Coach & Trainer`,
      organization: 'One8 Grassroots Network',
      district: coachCity.trim(),
      state: coachState.trim() || 'Maharashtra',
      coachingLevel: coachLevel,
      rating: 5.0,
      reviewsCount: 1,
      pricePer30Min: 0,
      experience: coachExp.trim() || '3 Yrs',
      bio: coachBio.trim() || 'Certified sports coach providing technical and tactical mentorship.',
      specialties: ['Technical Drills', 'Match Fitness'],
      guidanceTips: ['Focus on consistent repetitive drill execution and fundamental balance.']
    };

    if (onAddCoach) {
      onAddCoach(newCoach);
    }
    showToast(`Coach profile registered for ${coachName}!`);
    setShowRegisterModal(false);
    setCoachName('');
    setCoachCity('');
    setCoachBio('');
  };

  const handleDrillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drillUrl.trim()) return;
    showToast('Drill video submitted for review. Feedback will appear in notifications.');
    setShowVideoModal(false);
    setDrillUrl('');
    setDrillNotes('');
  };

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-4 pb-28 select-none max-w-7xl mx-auto w-full">
      {/* Toast Notice */}
      {toastNotice && (
        <div className="mb-4 bg-emerald-500/15 border border-emerald-500/40 p-3 rounded-xl flex items-center justify-between text-xs text-emerald-300 animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastNotice}</span>
          </div>
          <button onClick={() => setToastNotice(null)} className="text-emerald-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header Banner Card in Vibrant Purple Gradient matching Home Quick Action */}
      <div className="bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764] p-6 sm:p-7 rounded-3xl border border-purple-400/40 shadow-[0_16px_45px_rgba(168,85,247,0.28)] relative overflow-hidden transition-all duration-500 mb-6">
        <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-white bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm">
              <Users className="w-3.5 h-3.5 text-purple-300" />
              Verified Mentors & Coaches
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm">
              Coaches & Mentorship Network
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed">
              Connect with verified grassroots coaches, schedule training sessions, and submit drill clips for review.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowRegisterModal(true)}
              className="px-4 py-2.5 rounded-2xl bg-white text-purple-950 hover:bg-purple-50 text-xs sm:text-sm font-black transition-all shadow-xl active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Register Coach
            </button>
            <button
              type="button"
              onClick={() => setShowVideoModal(true)}
              className="px-3.5 py-2.5 rounded-2xl bg-black/35 hover:bg-black/50 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer backdrop-blur-sm"
            >
              <Video className="w-4 h-4 text-amber-300" /> Submit Drill
            </button>
          </div>
        </div>
      </div>

      {/* Sport, Level and Location Filters */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {/* Location proximity toggle */}
          {currentLocation && (
            <button
              type="button"
              onClick={() => setLocationFilterActive(!locationFilterActive)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                locationFilterActive
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-black border border-purple-400 shadow-md'
                  : 'bg-[#0E1526] text-white/75 border border-white/10 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <span>In {currentLocation.district || currentLocation.state}</span>
            </button>
          )}

          {sportsFilter.map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSelectedSport(sp)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedSport === sp
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-black border border-purple-400 shadow-md shadow-purple-500/25'
                  : 'bg-[#0E1526] text-white/75 border border-white/10 hover:text-white hover:border-purple-400/30'
              }`}
            >
              {sp}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {levelFilter.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-700 text-white font-black shadow-md border border-purple-300'
                  : 'bg-[#0E1526] text-white/70 border border-white/10 hover:text-white'
              }`}
            >
              {lvl === 'All' ? 'All Coaching Levels' : `${lvl} Level`}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid / Clean Empty State in Purple Gradient */}
      {filteredCoaches.length === 0 ? (
        <div className="p-10 sm:p-12 bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764] rounded-3xl border border-purple-400/40 shadow-xl text-center flex flex-col items-center justify-center space-y-3 my-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="w-16 h-16 rounded-2xl bg-black/35 backdrop-blur-md border border-white/20 flex items-center justify-center relative z-10">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="relative z-10">
            <h3 className="text-base sm:text-lg font-black text-white">No coaches available yet.</h3>
            <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm leading-relaxed font-medium">
              Verified coach profiles will appear here when available.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRegisterModal(true)}
            className="mt-2 px-5 py-2.5 bg-white text-purple-950 hover:bg-purple-50 rounded-2xl text-xs sm:text-sm font-black shadow-lg transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer relative z-10"
          >
            <Plus className="w-4 h-4" /> Apply as a Coach
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCoaches.map((coach) => (
            <div
              key={coach.id}
              className="bg-[#0E1526] rounded-3xl p-5 border border-white/10 hover:border-purple-400/50 hover:shadow-[0_12px_36px_rgba(168,85,247,0.22)] transition-all flex flex-col justify-between space-y-3 group transform hover:-translate-y-1 duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase bg-purple-500/20 text-purple-300 px-2.5 py-0.5 rounded-lg border border-purple-500/30">
                  {coach.sport}
                </span>
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {coach.rating}
                </span>
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-black text-white leading-tight group-hover:text-purple-300 transition-colors">
                  {coach.name}
                </h4>
                <p className="text-xs text-white/80 mt-0.5 font-medium">{coach.roleTitle || 'Coach & Mentor'}</p>
                <div className="flex items-center gap-1 text-[11px] text-white/70 mt-1">
                  <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                  <span>{coach.district || coach.state || 'India'}</span>
                </div>
              </div>

              {coach.bio && (
                <p className="text-xs text-white/85 line-clamp-2 leading-relaxed font-normal">
                  {coach.bio}
                </p>
              )}

              <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCoach(coach)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Register as a Coach */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111C2E] border border-white/10 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Register as a Coach</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRegisterCoach} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Coach Ramesh Kumar"
                  value={coachName}
                  onChange={(e) => setCoachName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                    Sport *
                  </label>
                  <select
                    value={coachSport}
                    onChange={(e) => setCoachSport(e.target.value as SportType)}
                    className="w-full h-10 px-2 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                  >
                    {sportsFilter.filter((s) => s !== 'All').map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                    Coaching Level
                  </label>
                  <select
                    value={coachLevel}
                    onChange={(e) => setCoachLevel(e.target.value as PlayingLevel)}
                    className="w-full h-10 px-2 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                  >
                    <option value="District">District Level</option>
                    <option value="State">State Level</option>
                    <option value="National">National Level</option>
                    <option value="International">International</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                    State / UT *
                  </label>
                  <select
                    value={coachState}
                    onChange={(e) => setCoachState(e.target.value)}
                    className="w-full h-10 px-2 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                  >
                    {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st.name} value={st.name}>{st.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                    District / City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pune, Giridih..."
                    value={coachCity}
                    onChange={(e) => setCoachCity(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 6 Yrs"
                    value={coachExp}
                    onChange={(e) => setCoachExp(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/80 uppercase mb-1">
                  Bio & Coaching Focus
                </label>
                <textarea
                  rows={3}
                  placeholder="Share your coaching background, certifications, and focus areas..."
                  value={coachBio}
                  onChange={(e) => setCoachBio(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 text-white font-black text-xs shadow-lg shadow-purple-500/25 transition-all cursor-pointer active:scale-95"
              >
                Register Coach Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Book Guidance Session */}
      {selectedCoach && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111C2E] border border-white/10 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Book Mentorship Session</h3>
                <p className="text-[10px] text-purple-300 font-bold">{selectedCoach.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCoach(null)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBookSession} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-white/80 uppercase mb-1">
                  Session Date
                </label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/80 uppercase mb-1">
                  Time Slot *
                </label>
                <select
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full h-9 px-2 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                >
                  <option value="">Select a slot</option>
                  <option value="07:00 AM - 07:45 AM">07:00 AM - 07:45 AM</option>
                  <option value="08:00 AM - 08:45 AM">08:00 AM - 08:45 AM</option>
                  <option value="04:30 PM - 05:15 PM">04:30 PM - 05:15 PM</option>
                  <option value="05:30 PM - 06:15 PM">05:30 PM - 06:15 PM</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isBooked}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 hover:from-purple-500 hover:to-indigo-600 text-white font-black text-xs shadow-lg shadow-purple-500/30 transition-all cursor-pointer active:scale-95"
              >
                {isBooked ? 'Confirming...' : 'Confirm Mentorship Request'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Video Drill Submission */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111C2E] border border-white/10 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Submit Drill Video</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDrillSubmit} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-white/80 uppercase mb-1">
                  Video URL or Cloud Link *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://drive.google.com/..."
                  value={drillUrl}
                  onChange={(e) => setDrillUrl(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/80 uppercase mb-1">
                  Notes / Drill Description
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. 30m sprint test, bowling runup release..."
                  value={drillNotes}
                  onChange={(e) => setDrillNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#080D18] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 hover:from-purple-500 hover:to-indigo-600 text-white font-black text-xs shadow-lg shadow-purple-500/30 transition-all cursor-pointer active:scale-95"
              >
                Submit for Coach Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
