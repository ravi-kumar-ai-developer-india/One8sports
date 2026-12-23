import React, { useState, useEffect } from 'react';
import {
  initialAthletes,
  initialMatches,
  initialTournaments,
  initialGrounds,
  initialCoaches,
  initialCommunityPosts,
  initialNotifications,
  loadStoredData,
  saveStoredData,
  clearAllStoredData
} from './data';
import {
  AthleteProfile,
  MatchScore,
  Tournament,
  Ground,
  Coach,
  CommunityPost,
  NotificationItem,
  UserRole,
  SportType,
  PlayingLevel
} from './types';

// Import modular sub-views
import MobileOnboarding from './components/MobileOnboarding';
import MobileHome from './components/MobileHome';
import MobileDiscover from './components/MobileDiscover';
import MobileLiveScores from './components/MobileLiveScores';
import MobileTournaments from './components/MobileTournaments';
import MobileBookings from './components/MobileBookings';
import MobileAIScout from './components/MobileAIScout';
import MobileCoachLive from './components/MobileCoachLive';
import MobilePlayerProfile from './components/MobilePlayerProfile';
import MobileCommunity from './components/MobileCommunity';
import MobileSettings from './components/MobileSettings';
import Header from './components/Header';
import { SelectedLocation } from './data/indiaLocations';

import { Home, Compass, Flame, MessageSquare, User, Settings, Award, CheckCircle2, X, ArrowLeft, ChevronRight, Trophy, Sparkles, Users } from 'lucide-react';

interface CurrentUser {
  name: string;
  city: string;
  sport: SportType;
  email: string;
  level: PlayingLevel;
}

export default function App() {
  // Shared Reactive States with LocalStorage Persistence (Zero Fake Data)
  const [athletes, setAthletes] = useState<AthleteProfile[]>(() =>
    loadStoredData('athletes', initialAthletes)
  );
  const [matches, setMatches] = useState<MatchScore[]>(() =>
    loadStoredData('matches', initialMatches)
  );
  const [tournaments, setTournaments] = useState<Tournament[]>(() =>
    loadStoredData('tournaments', initialTournaments)
  );
  const [grounds, setGrounds] = useState<Ground[]>(() =>
    loadStoredData('grounds', initialGrounds)
  );
  const [coaches, setCoaches] = useState<Coach[]>(() =>
    loadStoredData('coaches', initialCoaches)
  );
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() =>
    loadStoredData('communityPosts', initialCommunityPosts)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadStoredData('notifications', initialNotifications)
  );

  // User details
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() =>
    loadStoredData('current_user', {
      name: '',
      city: 'Mumbai',
      sport: 'Cricket',
      email: '',
      level: 'District'
    })
  );
  const [userRole, setUserRole] = useState<UserRole>(() =>
    loadStoredData('user_role', 'Athlete')
  );
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() =>
    loadStoredData('is_onboarded', false)
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation>(() =>
    loadStoredData('selected_location', {
      state: 'Maharashtra',
      district: 'Mumbai',
      formatted: 'Mumbai, Maharashtra'
    })
  );

  // Sync to storage
  useEffect(() => saveStoredData('athletes', athletes), [athletes]);
  useEffect(() => saveStoredData('matches', matches), [matches]);
  useEffect(() => saveStoredData('tournaments', tournaments), [tournaments]);
  useEffect(() => saveStoredData('grounds', grounds), [grounds]);
  useEffect(() => saveStoredData('coaches', coaches), [coaches]);
  useEffect(() => saveStoredData('communityPosts', communityPosts), [communityPosts]);
  useEffect(() => saveStoredData('notifications', notifications), [notifications]);
  useEffect(() => saveStoredData('current_user', currentUser), [currentUser]);
  useEffect(() => saveStoredData('user_role', userRole), [userRole]);
  useEffect(() => saveStoredData('is_onboarded', isOnboarded), [isOnboarded]);
  useEffect(() => saveStoredData('selected_location', selectedLocation), [selectedLocation]);

  // Client Navigation States inside Mobile view
  const [activeTab, setActiveTab] = useState<'home' | 'discover' | 'live' | 'community' | 'profile'>('home');
  const [subScreen, setSubScreen] = useState<string | null>(null);
  const [scoutedAthlete, setScoutedAthlete] = useState<AthleteProfile | null>(null);

  // Admin dynamic updates tracking
  const [customBookings, setCustomBookings] = useState<{ groundName: string; sport: SportType; city: string; price: number; date: string; slot: string; type: string }[]>([]);
  const [customTournamentsCount, setCustomTournamentsCount] = useState(0);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // 1. Interactive handlers
  const handleOnboardingComplete = (
    selectedRole: UserRole,
    userDetails?: { name: string; city: string; sport: SportType; email?: string }
  ) => {
    setUserRole(selectedRole);
    setIsOnboarded(true);

    if (userDetails) {
      const updatedUser: CurrentUser = {
        name: userDetails.name.trim() || 'Verified User',
        city: userDetails.city.trim() || 'Mumbai',
        sport: userDetails.sport || 'Cricket',
        email: userDetails.email?.trim() || '',
        level: 'District'
      };
      setCurrentUser(updatedUser);

      // Create a real initial profile for this athlete if user has athlete role
      if (selectedRole === 'Athlete') {
        const userAthlete: AthleteProfile = {
          id: `ath-user-${Date.now()}`,
          name: updatedUser.name,
          sport: updatedUser.sport,
          city: updatedUser.city,
          state: 'India',
          age: 19,
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop',
          rating: 4.9,
          scoutRating: 92,
          competitiveLevel: 'District',
          height: "5'10\"",
          weight: '70 kg',
          experience: 'Grassroots Player',
          matchesPlayed: 1,
          stats: [
            { label: 'Scout Index', value: '92' },
            { label: 'Playing Level', value: 'District' },
            { label: 'Matches', value: '1' },
            { label: 'Rating', value: '4.9' }
          ],
          consistency: 86,
          technique: 89,
          mentalStrength: 85,
          fitness: 91,
          strengths: ['Grassroots Agility', 'Match Focus'],
          bio: `Grassroots ${updatedUser.sport} player registered on One8Sports. Active for district tournaments, coach mentorship, and AIT evaluations.`,
          following: false,
          followers: 1
        };
        setAthletes((prev) => [userAthlete, ...prev.filter((a) => a.id !== userAthlete.id)]);
      }
    }

    setActiveTab('home');
    setSubScreen(null);
  };

  const handleUpdateUser = (name: string, city: string) => {
    setCurrentUser((prev) => ({ ...prev, name, city }));
    // Also update athlete profile if exists
    setAthletes((prev) =>
      prev.map((ath, idx) => (idx === 0 ? { ...ath, name, city } : ath))
    );
    showToast('Profile updated successfully!');
  };

  const handleLocationChange = (newLoc: SelectedLocation) => {
    setSelectedLocation(newLoc);
    const cityOrDistrict = newLoc.district || newLoc.state;
    setCurrentUser((prev) => ({ ...prev, city: cityOrDistrict }));
    setAthletes((prev) =>
      prev.map((ath, idx) => (idx === 0 ? { ...ath, city: cityOrDistrict, state: newLoc.state, district: newLoc.district } : ath))
    );
    showToast(`Location updated to ${newLoc.formatted}`);
  };

  const handleClearAllData = () => {
    clearAllStoredData();
    setAthletes([]);
    setMatches([]);
    setTournaments([]);
    setGrounds([]);
    setCommunityPosts([]);
    setNotifications([]);
    setCustomBookings([]);
    setCustomTournamentsCount(0);
    showToast('All stored platform records reset cleanly.');
  };

  const handleAddAthlete = (newAthlete: AthleteProfile) => {
    setAthletes((prev) => [newAthlete, ...prev]);
    showToast(`Registered ${newAthlete.name}'s SuperProfile!`);
  };

  const handleAddMatch = (newMatch: MatchScore) => {
    setMatches((prev) => [newMatch, ...prev]);
    showToast(`Match fixture "${newMatch.teamA.name} vs ${newMatch.teamB.name}" started!`);
  };

  const handleAddGround = (newGround: Ground) => {
    setGrounds((prev) => [newGround, ...prev]);
    showToast(`Ground facility "${newGround.name}" registered!`);
  };

  const handleFollowAthlete = (id: string) => {
    setAthletes((prev) =>
      prev.map((ath) => {
        if (ath.id === id) {
          const updatedFollowing = !ath.following;
          return {
            ...ath,
            following: updatedFollowing,
            followers: updatedFollowing ? ath.followers + 1 : Math.max(0, ath.followers - 1)
          };
        }
        return ath;
      })
    );
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleSelectAthleteProfile = (athlete: AthleteProfile) => {
    setScoutedAthlete(athlete);
    setSubScreen('athlete-detail');
  };

  const handleAddPost = (post: CommunityPost) => {
    setCommunityPosts((prev) => [post, ...prev]);
    showToast('Community post published!');
  };

  const handleLikePost = (postId: string) => {
    setCommunityPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.likedByMe;
          return {
            ...post,
            likedByMe: isLiked,
            likes: isLiked ? post.likes + 1 : Math.max(0, post.likes - 1)
          };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId: string, commentContent: string) => {
    setCommunityPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              {
                id: `c-${Date.now()}`,
                author: currentUser.name ? `${currentUser.name} (You)` : 'You',
                content: commentContent,
                time: 'Just now'
              }
            ]
          };
        }
        return post;
      })
    );
  };

  const handleCreateTournament = (newTour: Tournament) => {
    setTournaments((prev) => [newTour, ...prev]);
    setCustomTournamentsCount((prev) => prev + 1);

    // Add notification
    setNotifications((prev) => [
      {
        id: `not-${Date.now()}`,
        title: 'Tournament Published!',
        description: `Your newly created tournament "${newTour.title}" is officially live.`,
        time: 'Just now',
        type: 'tournament',
        read: false
      },
      ...prev
    ]);
    showToast(`Tournament "${newTour.title}" published!`);
  };

  const handleBookGround = (booking: {
    id: string;
    groundName: string;
    sport: SportType;
    city: string;
    price: number;
    date: string;
    slot: string;
    type: 'Play a Match' | 'Book a Team';
  }) => {
    setCustomBookings((prev) => [booking, ...prev]);

    // Add notification
    setNotifications((prev) => [
      {
        id: `not-${Date.now()}`,
        title: 'Booking Active!',
        description: `Successfully reserved slot at ${booking.groundName} for ${booking.slot}.`,
        time: 'Just now',
        type: 'booking',
        read: false
      },
      ...prev
    ]);
    showToast(`Slot reserved at ${booking.groundName}!`);
  };

  const handleLogout = () => {
    setIsOnboarded(false);
    setCustomBookings([]);
    setCustomTournamentsCount(0);
  };

  // 2. Render subscreen mapping for Mobile View
  const renderMobileScreen = () => {
    if (!isOnboarded) {
      return <MobileOnboarding onComplete={handleOnboardingComplete} />;
    }

    if (subScreen === 'athlete-detail' && scoutedAthlete) {
      return (
        <div className="h-full flex flex-col">
          {/* Header Back Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-[#1E293B]/70 shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-to-discover"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-blue-500/40"
                title="Back to Discovery"
                aria-label="Back to Discovery"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer" onClick={() => setSubScreen(null)}>Discovery</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white truncate max-w-[160px] sm:max-w-xs">{scoutedAthlete.name}</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <MobilePlayerProfile
              athlete={scoutedAthlete}
              onFollow={handleFollowAthlete}
              currentUser={currentUser}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'tournaments') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-amber-500/20 shadow-[0_4px_20px_rgba(245,158,11,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-tour"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-amber-400/60 hover:text-amber-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">Championships & Tournaments</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-black border border-amber-400/40 shadow-sm flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-300" />
                Cups & Leagues
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileTournaments
              tournaments={tournaments}
              onCreateTournament={handleCreateTournament}
              grounds={grounds}
              currentLocation={selectedLocation}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'bookings') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-emerald-500/20 shadow-[0_4px_20px_rgba(16,185,129,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-book"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-emerald-400/60 hover:text-emerald-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">Ground & Court Bookings</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-400/40 shadow-sm flex items-center gap-1">
                <Compass className="w-3 h-3 text-emerald-300" />
                Turfs & Courts
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileBookings grounds={grounds} onBookGround={handleBookGround} onAddGround={handleAddGround} />
          </div>
        </div>
      );
    }

    if (subScreen === 'ait' || subScreen === 'ai-scout') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-[0_4px_20px_rgba(6,182,212,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-scout"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-cyan-400/60 hover:text-cyan-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">AIT • AI Talent Identification</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-black border border-cyan-400/40 shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-300" />
                Drill Evaluation
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileAIScout
              currentAthlete={athletes[0] || null}
              athletes={athletes}
              onBack={() => setSubScreen(null)}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'coach-live') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-purple-500/20 shadow-[0_4px_20px_rgba(168,85,247,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-coach"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-purple-400/60 hover:text-purple-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">Coaches & Mentorship Network</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-black border border-purple-400/40 shadow-sm flex items-center gap-1">
                <Users className="w-3 h-3 text-purple-300" />
                Verified Mentors
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileCoachLive coaches={coaches} />
          </div>
        </div>
      );
    }

    if (subScreen === 'settings') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-[#1E293B]/70 shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-settings"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-blue-500/40"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">Platform Settings</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileSettings
              notifications={notifications}
              onMarkNotificationRead={handleMarkNotificationRead}
              userRole={userRole}
              onRoleChange={setUserRole}
              currentUserName={currentUser.name}
              currentUserCity={currentUser.city}
              onUpdateUser={handleUpdateUser}
              onClearAllData={handleClearAllData}
              onLogout={handleLogout}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'profile') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-blue-500/20 shadow-[0_4px_20px_rgba(37,99,235,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-profile"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-blue-400/60 hover:text-blue-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">My Sports Profile</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black border border-blue-400/40 shadow-sm flex items-center gap-1">
                <User className="w-3 h-3 text-blue-300" />
                Player Dossier
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <MobilePlayerProfile
              athlete={athletes[0] || null}
              onFollow={handleFollowAthlete}
              isOwnProfile={true}
              currentUser={currentUser}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'community') {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-pink-500/20 shadow-[0_4px_20px_rgba(236,72,153,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-community"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-pink-400/60 hover:text-pink-300 active:scale-95 shadow-sm"
                title="Back to Dashboard"
                aria-label="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">Grassroots Community</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-black border border-pink-400/40 shadow-sm flex items-center gap-1">
                <MessageSquare className="w-3 h-3 text-pink-300" />
                Grassroots Hub
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <MobileCommunity
              posts={communityPosts}
              onAddPost={handleAddPost}
              onLikePost={handleLikePost}
              onAddComment={handleAddComment}
              currentUserName={currentUser.name}
              currentUserRole={userRole}
            />
          </div>
        </div>
      );
    }

    if (subScreen === 'athlete-detail' && scoutedAthlete) {
      return (
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/95 backdrop-blur-md border-b border-blue-500/20 shadow-[0_4px_20px_rgba(37,99,235,0.12)] shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                id="btn-back-athlete-detail"
                onClick={() => setSubScreen(null)}
                className="w-8 h-8 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] text-white flex items-center justify-center transition-all cursor-pointer hover:border-blue-400/60 hover:text-blue-300 active:scale-95 shadow-sm"
                title="Back to Talent Discovery"
                aria-label="Back to Talent Discovery"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#A7B3C7] hover:text-white cursor-pointer transition-colors" onClick={() => setSubScreen(null)}>Talent Discovery</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A7B3C7]/60" />
                <span className="font-bold text-white">{scoutedAthlete.name}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black border border-blue-400/40 shadow-sm flex items-center gap-1">
                <User className="w-3 h-3 text-blue-300" />
                {scoutedAthlete.competitiveLevel || 'District'} Tier
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <MobilePlayerProfile
              athlete={scoutedAthlete}
              onFollow={handleFollowAthlete}
              isOwnProfile={false}
              currentUser={currentUser}
            />
          </div>
        </div>
      );
    }

    // Standard Bottom-Tab views
    switch (activeTab) {
      case 'discover':
        return (
          <div
            className="w-full h-full overflow-x-hidden overflow-y-hidden flex flex-col min-w-0 max-w-full box-border"
            style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box' }}
          >
            <MobileDiscover
              athletes={athletes}
              tournaments={tournaments}
              onFollowAthlete={handleFollowAthlete}
              onSelectAthlete={handleSelectAthleteProfile}
              onAddAthlete={handleAddAthlete}
              onNavigateToTournaments={() => setSubScreen('tournaments')}
            />
          </div>
        );
      case 'live':
        return (
          <div
            className="w-full h-full flex flex-col min-w-0 max-w-full box-border"
            style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}
          >
            <MobileLiveScores matches={matches} onAddMatch={handleAddMatch} />
          </div>
        );
      case 'community':
        return (
          <MobileCommunity
            posts={communityPosts}
            onAddPost={handleAddPost}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            currentUserName={currentUser.name}
            currentUserRole={userRole}
          />
        );
      case 'profile':
        return (
          <MobilePlayerProfile
            athlete={athletes[0] || null}
            onFollow={handleFollowAthlete}
            isOwnProfile={true}
            currentUser={currentUser}
          />
        );
      case 'home':
      default:
        return (
          <MobileHome
            matches={matches}
            tournaments={tournaments}
            athletes={athletes}
            coaches={coaches}
            onNavigateToSection={(sec) => setSubScreen(sec)}
            onFollowAthlete={handleFollowAthlete}
            onSelectAthlete={handleSelectAthleteProfile}
          />
        );
    }
  };

  return (
    <div
      className="h-screen w-full max-w-full bg-brand-bg text-white flex flex-col overflow-x-hidden overflow-y-hidden select-none"
      style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box' }}
    >
      {/* Toast Bar */}
      {toastMsg && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-brand-primary/40 text-white px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-2 text-xs animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0" />
          <span>{toastMsg}</span>
          <button onClick={() => setToastMsg(null)} className="ml-2 text-text-muted hover:text-white">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Onboarding Screen if not completed */}
      {!isOnboarded ? (
        <div className="flex-1 w-full max-w-md mx-auto flex flex-col h-full overflow-hidden">
          <MobileOnboarding onComplete={handleOnboardingComplete} />
        </div>
      ) : (
        /* Pure Responsive App Container with comfortable desktop & mobile scaling */
        <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col h-full relative overflow-hidden sm:border-x sm:border-brand-border/60 sm:shadow-2xl transition-all duration-300">
          {/* Header at Top: One8Logo (left), Location, Notifications, Profile, Settings (far right) */}
          <Header
            currentLocation={selectedLocation}
            onLocationChange={handleLocationChange}
            onOpenSettings={() => setSubScreen('settings')}
            onOpenProfile={() => {
              setActiveTab('profile');
              setSubScreen(null);
            }}
            onOpenNotifications={() => setSubScreen('settings')}
            onLogoClick={() => {
              setActiveTab('home');
              setSubScreen(null);
            }}
            notifications={notifications}
            userName={currentUser.name}
          />

          {/* Main App Content View */}
          <main className="flex-1 overflow-hidden relative flex flex-col w-full max-w-full min-w-0 box-border">
            {renderMobileScreen()}
          </main>

          {/* Persistent Mobile Bottom Navigation Bar */}
          {!subScreen && (
            <nav className="shrink-0 h-[64px] bg-brand-card/95 backdrop-blur-md border-t border-brand-border/60 flex items-center justify-around px-4 z-40 w-full">
              <button
                id="nav-tab-home"
                onClick={() => {
                  setActiveTab('home');
                  setSubScreen(null);
                }}
                className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
                  activeTab === 'home' ? 'text-brand-primary scale-110 font-bold' : 'text-text-muted hover:text-white'
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="text-[9px] mt-0.5">Home</span>
              </button>

              <button
                id="nav-tab-discover"
                onClick={() => {
                  setActiveTab('discover');
                  setSubScreen(null);
                }}
                className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
                  activeTab === 'discover' ? 'text-brand-primary scale-110 font-bold' : 'text-text-muted hover:text-white'
                }`}
              >
                <Compass className="w-5 h-5" />
                <span className="text-[9px] mt-0.5">Talent</span>
              </button>

              {/* Elevated center live scores button */}
              <button
                id="nav-tab-live"
                onClick={() => {
                  setActiveTab('live');
                  setSubScreen(null);
                }}
                className="w-13 h-13 rounded-full bg-brand-primary text-white flex flex-col items-center justify-center shadow-lg shadow-brand-primary/40 -translate-y-3.5 border-4 border-brand-bg transition-all active:scale-90 cursor-pointer"
              >
                <Flame className="w-6 h-6 animate-pulse" />
                <span className="text-[8px] font-black uppercase mt-0.5 tracking-tighter">Live</span>
              </button>

              <button
                id="nav-tab-community"
                onClick={() => {
                  setActiveTab('community');
                  setSubScreen(null);
                }}
                className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
                  activeTab === 'community' ? 'text-brand-primary scale-110 font-bold' : 'text-text-muted hover:text-white'
                }`}
              >
                <MessageSquare className="w-5 h-5" />
                <span className="text-[9px] mt-0.5">Community</span>
              </button>

              <button
                id="nav-tab-profile"
                onClick={() => {
                  setActiveTab('profile');
                  setSubScreen(null);
                }}
                className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
                  activeTab === 'profile' ? 'text-brand-primary scale-110 font-bold' : 'text-text-muted hover:text-white'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="text-[9px] mt-0.5">Profile</span>
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
