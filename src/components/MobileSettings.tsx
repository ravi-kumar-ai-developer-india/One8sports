import React, { useState, useEffect } from 'react';
import { NotificationItem, UserRole } from '../types';
import {
  Bell,
  User,
  Shield,
  Globe,
  Languages,
  LogOut,
  Check,
  Eye,
  Key,
  Save,
  Trash2,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Zap,
  Lock
} from 'lucide-react';

interface SettingsProps {
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onLogout: () => void;
  currentUserName?: string;
  currentUserCity?: string;
  onUpdateUser?: (name: string, city: string) => void;
  onClearAllData?: () => void;
}

export default function MobileSettings({
  notifications,
  onMarkNotificationRead,
  userRole,
  onRoleChange,
  onLogout,
  currentUserName = 'Athlete User',
  currentUserCity = 'Mumbai',
  onUpdateUser,
  onClearAllData
}: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'notifications' | 'profile' | 'system'>('notifications');

  // Edit profile states
  const [name, setName] = useState(currentUserName);
  const [city, setCity] = useState(currentUserCity);
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [privacyMode, setPrivacyMode] = useState(true);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    setName(currentUserName);
  }, [currentUserName]);

  useEffect(() => {
    setCity(currentUserCity);
  }, [currentUserCity]);

  const showTemporaryNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice(null), 3500;
    }, 3500);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser(name, city);
    }
    showTemporaryNotice('Profile updated successfully! Real credentials saved.');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-5 pb-28 select-none max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-2xl font-black font-display text-white tracking-tight">App Settings</h2>
          <p className="text-xs text-white/80 mt-0.5">Control notifications, profile, and user preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-black uppercase px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20">
            {userRole} Account
          </span>
        </div>
      </div>

      {/* Floating Status Notice */}
      {statusNotice && (
        <div className="mb-5 p-3.5 bg-emerald-500/25 border border-emerald-400/50 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-between shadow-xl backdrop-blur-md animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{statusNotice}</span>
          </div>
          <button
            onClick={() => setStatusNotice(null)}
            className="text-white/70 hover:text-white p-1"
            aria-label="Dismiss notice"
          >
            ✕
          </button>
        </div>
      )}

      {/* Navigation Sub-Tabs Bar with Section-Matched Active Colors (3 clean tabs) */}
      <div className="grid grid-cols-3 gap-2 mb-6 bg-[#0E1526]/90 p-1.5 rounded-2xl border border-white/10 shadow-lg">
        {/* Tab 1: Alerts (Yellow) */}
        <button
          id="btn-settings-notif"
          onClick={() => setActiveTab('notifications')}
          className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all duration-300 text-center flex flex-col items-center justify-center relative cursor-pointer active:scale-95 min-h-[50px] ${
            activeTab === 'notifications'
              ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 shadow-[0_4px_20px_rgba(245,158,11,0.45)] border border-amber-300 ring-2 ring-white/20'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <Bell className="w-4 h-4 mb-1" />
          <span className="truncate max-w-full">Alerts</span>
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-2 px-1.5 py-0.2 bg-red-600 text-white text-[9px] font-black rounded-full shadow-sm animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Tab 2: Profile (Royal Blue) */}
        <button
          id="btn-settings-profile"
          onClick={() => setActiveTab('profile')}
          className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all duration-300 text-center flex flex-col items-center justify-center relative cursor-pointer active:scale-95 min-h-[50px] ${
            activeTab === 'profile'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-[0_4px_20px_rgba(37,99,235,0.45)] border border-blue-400 ring-2 ring-white/20'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <User className="w-4 h-4 mb-1" />
          <span className="truncate max-w-full">Profile</span>
        </button>

        {/* Tab 3: System (Rich Purple) */}
        <button
          id="btn-settings-system"
          onClick={() => setActiveTab('system')}
          className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all duration-300 text-center flex flex-col items-center justify-center relative cursor-pointer active:scale-95 min-h-[50px] ${
            activeTab === 'system'
              ? 'bg-gradient-to-r from-purple-600 via-fuchsia-700 to-purple-800 text-white shadow-[0_4px_20px_rgba(168,85,247,0.45)] border border-purple-400 ring-2 ring-white/20'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <Globe className="w-4 h-4 mb-1" />
          <span className="truncate max-w-full">System</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* 1. ALERTS SECTION (VIBRANT YELLOW GRADIENT & RED ALERTS) */}
      {/* ======================================================== */}
      {activeTab === 'notifications' && (
        <div className="space-y-5 animate-in fade-in duration-300">
          {/* Main Section Header Banner Card in Vibrant Yellow Gradient */}
          <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-950 p-6 sm:p-7 rounded-3xl border border-amber-400/40 shadow-[0_16px_45px_rgba(245,158,11,0.28)] relative overflow-hidden transition-all duration-500">
            {/* Ambient glow orbs */}
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/15 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-black/25 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-white/90 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm">
                  <Bell className="w-3.5 h-3.5 text-white" />
                  Alerts & Activity Feeds
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm">
                  Notification Logs
                </h3>
                <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed">
                  Real-time match updates, tournament brackets, and ground booking alerts
                </p>
              </div>

              {unreadCount > 0 && (
                <div className="bg-black/40 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-2xl flex items-center gap-2 self-start sm:self-auto">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse"></span>
                  <span className="text-xs font-black text-white">{unreadCount} unread alert</span>
                </div>
              )}
            </div>
          </div>

          {/* Notification Alerts List */}
          <div className="space-y-3">
            {notifications.length === 0 ? (
              /* Empty Notification Card in Vibrant Yellow Gradient */
              <div className="p-8 sm:p-10 bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-950 rounded-3xl border border-amber-400/40 shadow-[0_16px_45px_rgba(245,158,11,0.25)] text-center flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500">
                <div className="absolute top-0 right-0 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none"></div>
                <div className="w-14 h-14 rounded-2xl bg-black/30 backdrop-blur-md border border-white/25 flex items-center justify-center mb-3 shadow-lg relative z-10">
                  <Bell className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-base sm:text-lg font-black text-white relative z-10">
                  No notification alerts
                </h4>
                <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm relative z-10 leading-relaxed font-medium">
                  Real tournament, match, and booking notifications will appear here.
                </p>
              </div>
            ) : (
              /* Individual Notification Alert Cards: Vibrant Red Gradient with subtle glow as requested */
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  id={`notification-log-card-${notif.id}`}
                  onClick={() => {
                    onMarkNotificationRead(notif.id);
                    showTemporaryNotice(`Marked "${notif.title}" as read`);
                  }}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative flex items-start gap-3.5 group active:scale-[0.98] ${
                    notif.read
                      ? 'bg-gradient-to-br from-red-800/90 via-rose-900/85 to-red-950 border-red-500/30 opacity-85 shadow-[0_6px_20px_rgba(239,68,68,0.18)]'
                      : 'bg-gradient-to-br from-red-600 via-rose-700 to-red-950 border-red-400/50 shadow-[0_10px_30px_rgba(239,68,68,0.3)] ring-1 ring-white/20'
                  }`}
                >
                  {/* Glowing ambient light inside red alert card */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

                  {!notif.read && (
                    <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse"></span>
                  )}

                  {/* Icon badge */}
                  <div className="w-11 h-11 rounded-2xl bg-black/30 backdrop-blur-md border border-white/25 flex items-center justify-center text-xl shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    {notif.type === 'match'
                      ? '🏏'
                      : notif.type === 'booking'
                      ? '📅'
                      : notif.type === 'community'
                      ? '🤝'
                      : '🏆'}
                  </div>

                  <div className="flex-1 min-w-0 relative z-10">
                    <h4 className="text-xs sm:text-sm font-black text-white leading-tight drop-shadow-sm">
                      {notif.title}
                    </h4>
                    <p className="text-xs text-white/90 mt-1 leading-relaxed font-normal">
                      {notif.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2.5">
                      <span className="text-[10px] text-white/80 font-mono bg-black/30 px-2 py-0.5 rounded-md border border-white/15">
                        {notif.time}
                      </span>
                      {notif.read ? (
                        <span className="text-[10px] text-white/70 font-semibold flex items-center gap-0.5">
                          <Check className="w-3 h-3 text-white" /> Read
                        </span>
                      ) : (
                        <span className="text-[10px] text-white font-bold bg-white/20 px-2 py-0.5 rounded-md border border-white/30">
                          Tap to Mark Read
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. PROFILE SECTION (PREMIUM ROYAL-BLUE GRADIENT)        */}
      {/* ======================================================== */}
      {activeTab === 'profile' && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <form
            onSubmit={handleProfileSave}
            className="bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-950 p-6 sm:p-8 rounded-3xl border border-blue-400/40 shadow-[0_16px_45px_rgba(37,99,235,0.32)] relative overflow-hidden transition-all duration-500 space-y-5"
          >
            {/* Ambient light reflections */}
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-white/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-16 -left-16 w-52 h-52 bg-black/25 rounded-full blur-3xl pointer-events-none"></div>

            {/* Profile Section Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/20 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-md">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                    Edit User Profile
                  </h3>
                  <p className="text-xs text-white/85">Manage your athlete credentials and sports hub</p>
                </div>
              </div>
              <span className="text-[11px] font-black uppercase bg-black/30 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/20">
                Royal-Blue Theme
              </span>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 relative z-10">
              {/* Full Name */}
              <div>
                <label className="block text-xs text-white uppercase mb-1.5 font-bold tracking-wider">
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-11 px-4 bg-black/35 backdrop-blur-md rounded-2xl border border-white/25 text-white text-xs sm:text-sm placeholder-white/50 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Primary Sports Hub / City */}
              <div>
                <label className="block text-xs text-white uppercase mb-1.5 font-bold tracking-wider">
                  Primary Sports Hub / City
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter your city"
                    className="w-full h-11 px-4 bg-black/35 backdrop-blur-md rounded-2xl border border-white/25 text-white text-xs sm:text-sm placeholder-white/50 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all font-medium"
                  />
                </div>
              </div>

              {/* App Role Context */}
              <div>
                <label className="block text-xs text-white uppercase mb-1.5 font-bold tracking-wider">
                  App Role Context
                </label>
                <select
                  value={userRole}
                  onChange={(e) => onRoleChange(e.target.value as UserRole)}
                  className="w-full h-11 px-4 bg-black/35 backdrop-blur-md rounded-2xl border border-white/25 text-white text-xs sm:text-sm focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all font-medium cursor-pointer"
                >
                  <option value="Athlete" className="bg-[#080D18] text-white">Athlete / Player</option>
                  <option value="Parent" className="bg-[#080D18] text-white">Parent</option>
                  <option value="Coach" className="bg-[#080D18] text-white">Coach / Scout</option>
                  <option value="Ground Owner" className="bg-[#080D18] text-white">Ground Owner</option>
                  <option value="Organizer" className="bg-[#080D18] text-white">Tournament Organizer</option>
                </select>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-2 relative z-10">
              <button
                type="submit"
                id="btn-settings-save-profile"
                className="w-full h-12 bg-white text-blue-900 hover:bg-slate-100 font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 cursor-pointer"
              >
                <Save className="w-4 h-4 text-blue-800" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. SYSTEM SECTION (RICH PURPLE GRADIENT)                */}
      {/* ======================================================== */}
      {activeTab === 'system' && (
        <div className="space-y-5 animate-in fade-in duration-300">
          {/* Card 1: Locale / Language Selector */}
          <div className="bg-gradient-to-br from-purple-700 via-purple-800 to-indigo-950 p-6 sm:p-7 rounded-3xl border border-purple-400/40 shadow-[0_16px_45px_rgba(168,85,247,0.32)] relative overflow-hidden transition-all duration-500 space-y-4">
            <div className="absolute -top-14 -right-14 w-48 h-48 bg-white/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex items-center gap-2.5 pb-3 border-b border-white/20 relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-md">
                <Languages className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                  Locale / Language translation
                </h3>
                <p className="text-xs text-white/85">Choose your preferred vernacular interface</p>
              </div>
            </div>

            <div className="flex bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 relative z-10">
              <button
                type="button"
                id="lang-btn-english"
                onClick={() => {
                  setLanguage('English');
                  showTemporaryNotice('Language set to English');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-black text-center transition-all duration-300 cursor-pointer active:scale-95 ${
                  language === 'English'
                    ? 'bg-white text-purple-950 shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                id="lang-btn-hindi"
                onClick={() => {
                  setLanguage('Hindi');
                  showTemporaryNotice('Language preference set to हिन्दी (Hindi)');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-black text-center transition-all duration-300 cursor-pointer active:scale-95 ${
                  language === 'Hindi'
                    ? 'bg-white text-purple-950 shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                हिन्दी (Hindi)
              </button>
            </div>
          </div>

          {/* Card 2: Scouting Privacy Lock */}
          <div className="bg-gradient-to-br from-purple-700 via-purple-800 to-indigo-950 p-6 sm:p-7 rounded-3xl border border-purple-400/40 shadow-[0_16px_45px_rgba(168,85,247,0.32)] relative overflow-hidden transition-all duration-500 space-y-4">
            <div className="absolute -bottom-14 -left-14 w-48 h-48 bg-black/25 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex items-center gap-2.5 pb-3 border-b border-white/20 relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-md">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                  Scouting Privacy Lock
                </h3>
                <p className="text-xs text-white/85">Manage visibility to certified scouts and academies</p>
              </div>
            </div>

            <label className="flex items-start gap-3.5 text-xs sm:text-sm cursor-pointer select-none p-3.5 bg-black/35 backdrop-blur-md rounded-2xl border border-white/20 relative z-10 transition-all hover:bg-black/50">
              <input
                type="checkbox"
                checked={privacyMode}
                onChange={() => setPrivacyMode(!privacyMode)}
                className="w-5 h-5 rounded-lg border-white/30 text-purple-600 focus:ring-purple-400 mt-0.5 bg-black/40 cursor-pointer"
              />
              <div className="space-y-1">
                <span className="font-black text-white block">Anonymous Athlete Mode</span>
                <span className="text-xs text-white/85 block leading-relaxed font-normal">
                  Hides direct scouting analytics from coaches without approval.
                </span>
              </div>
            </label>
          </div>

          {/* Card 3: Clear All Data Section */}
          {onClearAllData && (
            <div className="bg-gradient-to-br from-rose-900 via-red-900 to-red-950 p-6 sm:p-7 rounded-3xl border border-red-500/40 shadow-[0_16px_45px_rgba(239,68,68,0.28)] relative overflow-hidden transition-all duration-500 space-y-3">
              <div className="flex items-center gap-2.5 pb-3 border-b border-white/20 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-md">
                  <Trash2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                    Zero Fake Data Reset
                  </h3>
                  <p className="text-xs text-white/85">Erase client records and return to factory state</p>
                </div>
              </div>

              <p className="text-xs text-white/90 leading-relaxed relative z-10 font-normal">
                Remove all locally stored athlete records, matches, ground bookings, and tournaments to reset the platform to a completely empty state.
              </p>

              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  showTemporaryNotice('All data has been cleared. The app is completely empty and clean.');
                }}
                className="w-full py-3 bg-white/20 hover:bg-white/30 active:scale-95 border border-white/30 text-white rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer shadow-md"
              >
                Clear All Data
              </button>
            </div>
          )}

          {/* Card 4: Logout Button */}
          <button
            type="button"
            id="btn-settings-logout"
            onClick={onLogout}
            className="w-full h-12 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_10px_30px_rgba(239,68,68,0.3)] active:scale-95 cursor-pointer border border-red-400/40"
          >
            <LogOut className="w-4 h-4 text-white" />
            <span>Logout from One8Sports</span>
          </button>
        </div>
      )}
    </div>
  );
}
