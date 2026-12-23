import React, { useState } from 'react';
import One8Logo from './One8Logo';
import { MapPin, Settings, Bell, User } from 'lucide-react';
import { NotificationItem } from '../types';
import { SelectedLocation } from '../data/indiaLocations';
import LocationSelectorModal from './LocationSelectorModal';

interface HeaderProps {
  currentLocation?: SelectedLocation;
  onLocationChange?: (newLoc: SelectedLocation) => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onOpenNotifications?: () => void;
  onLogoClick?: () => void;
  notifications?: NotificationItem[];
  userName?: string;
}

export default function Header({
  currentLocation = {
    state: 'Maharashtra',
    district: 'Mumbai',
    formatted: 'Mumbai, Maharashtra'
  },
  onLocationChange,
  onOpenSettings,
  onOpenProfile,
  onOpenNotifications,
  onLogoClick,
  notifications = [],
  userName = 'Athlete'
}: HeaderProps) {
  const [showLocationModal, setShowLocationModal] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSelectLocation = (loc: SelectedLocation) => {
    if (onLocationChange) {
      onLocationChange(loc);
    }
  };

  const displayLocation = currentLocation.district
    ? `${currentLocation.district}, ${currentLocation.state}`
    : currentLocation.state || 'Select Location';

  return (
    <>
      <header className="shrink-0 h-16 w-full bg-[#080D18]/95 backdrop-blur-md border-b border-[#1E293B]/70 px-4 sm:px-6 md:px-8 z-40 flex items-center justify-between gap-4">
        {/* Left Zone: One8Sports Brand Logo & Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <One8Logo size="md" onClick={onLogoClick} />
        </div>

        {/* Right Zone: Controls Horizontally Aligned */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* 1. Global Location Selector */}
          <button
            type="button"
            id="header-location-selector"
            onClick={() => setShowLocationModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] hover:border-blue-500/40 text-xs text-[#A7B3C7] hover:text-white transition-all cursor-pointer max-w-[140px] sm:max-w-[220px] focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            title={`Current Sports Location: ${displayLocation}`}
            aria-label={`Current Sports Location: ${displayLocation}`}
          >
            <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate text-[11px] sm:text-xs font-medium">
              {displayLocation}
            </span>
          </button>

          {/* 2. Notification Bell */}
          <button
            type="button"
            id="header-notifications-btn"
            onClick={onOpenNotifications || onOpenSettings}
            className="w-10 h-10 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] hover:border-blue-500/40 text-[#A7B3C7] hover:text-white flex items-center justify-center relative transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            title={unreadCount > 0 ? `${unreadCount} unread notifications` : 'Notifications'}
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-blue-600 text-[9px] font-black text-white flex items-center justify-center border-2 border-[#080D18]">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* 3. User Profile Button */}
          <button
            type="button"
            id="header-profile-btn"
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-xl bg-[#111C2E] hover:bg-[#1A2840] border border-[#1E293B] hover:border-blue-500/40 text-[#A7B3C7] hover:text-white transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            title={`Profile: ${userName}`}
            aria-label="View Sports Profile"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
              {userName ? userName.charAt(0) : <User className="w-3.5 h-3.5" />}
            </div>
            <span className="hidden md:inline text-xs font-semibold text-white truncate max-w-[90px]">
              {userName || 'Profile'}
            </span>
          </button>

          {/* 4. Settings Gear Button - FAR RIGHT, Clearly Visible, Comfortable 40px Target */}
          <button
            type="button"
            id="header-settings-btn"
            onClick={onOpenSettings}
            className="w-10 h-10 rounded-xl bg-[#111C2E] hover:bg-blue-600/20 active:bg-blue-600/30 border border-[#1E293B] hover:border-blue-500/40 text-[#A7B3C7] hover:text-white flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            title="Settings"
            aria-label="Settings"
          >
            <Settings className="w-5 h-5 transition-transform duration-300 hover:rotate-45" />
          </button>
        </div>
      </header>

      {/* Global Location Selector Modal supporting all 28 states & 8 UTs */}
      <LocationSelectorModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        currentLocation={currentLocation}
        onSelectLocation={handleSelectLocation}
      />
    </>
  );
}
