import React, { useState } from 'react';
import {
  ALL_INDIAN_STATES_AND_UTS,
  StateLocation,
  SelectedLocation
} from '../data/indiaLocations';
import { MapPin, Search, Navigation, Check, X, ChevronRight, ArrowLeft } from 'lucide-react';

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: SelectedLocation;
  onSelectLocation: (loc: SelectedLocation) => void;
}

export default function LocationSelectorModal({
  isOpen,
  onClose,
  currentLocation,
  onSelectLocation
}: LocationSelectorModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedState, setSelectedState] = useState<StateLocation | null>(null);
  const [stateSearch, setStateSearch] = useState('');
  const [districtSearch, setDistrictSearch] = useState('');
  const [customDistrict, setCustomDistrict] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  // Filter states and UTs
  const filteredStates = ALL_INDIAN_STATES_AND_UTS.filter((item) =>
    item.name.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const statesList = filteredStates.filter((s) => s.type === 'State');
  const utsList = filteredStates.filter((s) => s.type === 'Union Territory');

  // Step 1: User picks state
  const handlePickState = (stateObj: StateLocation) => {
    setSelectedState(stateObj);
    setDistrictSearch('');
    setCustomDistrict('');
    setStep(2);
  };

  // Step 2: User picks district
  const handlePickDistrict = (districtName: string) => {
    if (!selectedState) return;
    const finalLoc: SelectedLocation = {
      state: selectedState.name,
      district: districtName,
      formatted: `${districtName}, ${selectedState.name}`
    };
    onSelectLocation(finalLoc);
    onClose();
  };

  const handleCustomDistrictSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedState || !customDistrict.trim()) return;
    const cleaned = customDistrict.trim();
    const finalLoc: SelectedLocation = {
      state: selectedState.name,
      district: cleaned,
      formatted: `${cleaned}, ${selectedState.name}`
    };
    onSelectLocation(finalLoc);
    onClose();
  };

  // GPS action: request browser geolocation
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationStatus('Locating nearby sports hub...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        // Approximate region detection based on standard Indian coordinate bounding box
        // Maharashtra / Mumbai region: 18-20 N, 72-74 E
        // Delhi / NCR region: 28-29 N, 76-78 E
        // Karnataka / Bengaluru: 12-14 N, 77-78 E
        // Tamil Nadu / Chennai: 12-14 N, 79-81 E
        // West Bengal / Kolkata: 22-23 N, 88-89 E
        // Punjab / Chandigarh: 30-31 N, 75-77 E
        // Jharkhand: 23-25 N, 84-87 E
        // Telangana / Hyderabad: 17-18 N, 78-79 E
        let matchedState = 'Maharashtra';
        let matchedDistrict = 'Mumbai';

        if (lat >= 28 && lat <= 29.5 && lng >= 76.5 && lng <= 78) {
          matchedState = 'National Capital Territory of Delhi';
          matchedDistrict = 'New Delhi';
        } else if (lat >= 12 && lat <= 14 && lng >= 77 && lng <= 78.5) {
          matchedState = 'Karnataka';
          matchedDistrict = 'Bengaluru';
        } else if (lat >= 12.5 && lat <= 13.5 && lng >= 79.5 && lng <= 80.5) {
          matchedState = 'Tamil Nadu';
          matchedDistrict = 'Chennai';
        } else if (lat >= 22 && lat <= 23 && lng >= 87.8 && lng <= 89) {
          matchedState = 'West Bengal';
          matchedDistrict = 'Kolkata';
        } else if (lat >= 17 && lat <= 18 && lng >= 78 && lng <= 79) {
          matchedState = 'Telangana';
          matchedDistrict = 'Hyderabad';
        } else if (lat >= 23 && lat <= 25 && lng >= 84 && lng <= 87) {
          matchedState = 'Jharkhand';
          matchedDistrict = 'Ranchi';
        } else if (lat >= 30 && lat <= 31.5 && lng >= 75 && lng <= 77.5) {
          matchedState = 'Punjab';
          matchedDistrict = 'Chandigarh';
        }

        const gpsLoc: SelectedLocation = {
          state: matchedState,
          district: matchedDistrict,
          formatted: `${matchedDistrict}, ${matchedState}`
        };
        onSelectLocation(gpsLoc);
        setLocationStatus(`Detected: ${gpsLoc.formatted}`);
        setTimeout(() => {
          onClose();
        }, 800);
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus('Location permission denied. Please select your state and district manually.');
        } else {
          setLocationStatus('Could not retrieve GPS position. Please select manually.');
        }
      },
      { timeout: 8000, enableHighAccuracy: false }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#111C2E] border border-[#1E293B] rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-8 h-8 rounded-xl bg-[#101827] hover:bg-[#1E293B] border border-[#1E293B] text-slate-300 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Back to states"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white font-display">
                {step === 1 ? 'Select State / Union Territory' : `Select City in ${selectedState?.name}`}
              </h3>
              <p className="text-[11px] text-[#A7B3C7]">
                {step === 1 ? 'Step 1 of 2: India-wide sports region' : 'Step 2 of 2: District or sports hub'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#101827] hover:bg-[#1E293B] border border-[#1E293B] text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* GPS Quick Action */}
        {step === 1 && (
          <div className="py-3 border-b border-[#1E293B]">
            <button
              type="button"
              onClick={handleDetectGPS}
              disabled={isLocating}
              className="w-full py-2.5 px-3.5 rounded-2xl bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-blue-300 hover:text-white text-xs font-bold transition-all flex items-center justify-between group cursor-pointer active:scale-[0.99]"
            >
              <div className="flex items-center gap-2">
                <Navigation className={`w-4 h-4 text-blue-400 ${isLocating ? 'animate-spin' : 'group-hover:rotate-45 transition-transform'}`} />
                <span>{isLocating ? 'Detecting Location...' : 'Use My Current Location'}</span>
              </div>
              <span className="text-[10px] text-blue-400 font-mono">GPS Auto-Detect</span>
            </button>
            {locationStatus && (
              <p className="text-[11px] text-amber-300 mt-2 px-1">
                {locationStatus}
              </p>
            )}
          </div>
        )}

        {/* Search Bar */}
        <div className="py-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#A7B3C7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={step === 1 ? 'Search 28 States & 8 Union Territories...' : `Search districts in ${selectedState?.name}...`}
              value={step === 1 ? stateSearch : districtSearch}
              onChange={(e) => (step === 1 ? setStateSearch(e.target.value) : setDistrictSearch(e.target.value))}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#080D18] border border-[#1E293B] text-xs text-white placeholder-[#A7B3C7]/50 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* STEP 1: STATES & UTS SELECTION */}
        {step === 1 && (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
            {/* 28 States Section */}
            {statesList.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#A7B3C7]">
                    28 States ({statesList.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {statesList.map((state) => {
                    const isSelected = currentLocation.state === state.name;
                    return (
                      <button
                        key={state.name}
                        type="button"
                        onClick={() => handlePickState(state)}
                        className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                            : 'bg-[#101827] hover:bg-[#16253D] border-[#1E293B] hover:border-blue-500/40 text-slate-200'
                        }`}
                      >
                        <div>
                          <span className="text-xs font-semibold block">{state.name}</span>
                          <span className="text-[10px] text-[#A7B3C7] mt-0.5 block">
                            {state.districts.length} Sports Districts
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#A7B3C7] group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 8 Union Territories Section */}
            {utsList.length > 0 && (
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    8 Union Territories ({utsList.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {utsList.map((ut) => {
                    const isSelected = currentLocation.state === ut.name;
                    return (
                      <button
                        key={ut.name}
                        type="button"
                        onClick={() => handlePickState(ut)}
                        className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-amber-400/20 border-amber-400 text-white font-bold'
                            : 'bg-[#101827] hover:bg-[#16253D] border-[#1E293B] hover:border-amber-400/40 text-slate-200'
                        }`}
                      >
                        <div>
                          <span className="text-xs font-semibold block">{ut.name}</span>
                          <span className="text-[10px] text-amber-300/80 mt-0.5 block">Union Territory</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#A7B3C7] group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredStates.length === 0 && (
              <div className="p-8 text-center text-xs text-[#A7B3C7]">
                No matching state or Union Territory found for "{stateSearch}".
              </div>
            )}
          </div>
        )}

        {/* STEP 2: DISTRICT / CITY SELECTION */}
        {step === 2 && selectedState && (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
            {/* "All Districts / Entire State" option */}
            <button
              type="button"
              onClick={() => handlePickDistrict(`All ${selectedState.name}`)}
              className="w-full p-3 rounded-2xl bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/40 text-blue-300 hover:text-white text-xs font-bold text-left transition-all flex items-center justify-between group cursor-pointer"
            >
              <div>
                <span className="block font-bold">All Districts / Entire {selectedState.name}</span>
                <span className="text-[10px] text-blue-300/80 font-normal">Show tournaments, grounds & coaches statewide</span>
              </div>
              <ChevronRight className="w-4 h-4 text-blue-400" />
            </button>

            {/* District Chips */}
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#A7B3C7] block mb-2">
                Major Sports Districts in {selectedState.name}
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedState.districts
                  .filter((d) => d.toLowerCase().includes(districtSearch.toLowerCase()))
                  .map((district) => {
                    const isSelected =
                      currentLocation.state === selectedState.name &&
                      currentLocation.district.toLowerCase() === district.toLowerCase();
                    return (
                      <button
                        key={district}
                        type="button"
                        onClick={() => handlePickDistrict(district)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white font-bold shadow-md'
                            : 'bg-[#101827] hover:bg-[#16253D] border border-[#1E293B] hover:border-blue-500/40 text-slate-200 hover:text-white'
                        }`}
                      >
                        {district}
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Custom District / Locality Form */}
            <form onSubmit={handleCustomDistrictSubmit} className="pt-3 border-t border-[#1E293B] space-y-2">
              <label htmlFor="custom-locality" className="block text-[10px] font-black uppercase tracking-wider text-[#A7B3C7]">
                Or Enter Specific Locality / Village / Town
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-locality"
                  type="text"
                  placeholder={`e.g. Giridih Town, Malappuram Sector 4...`}
                  value={customDistrict}
                  onChange={(e) => setCustomDistrict(e.target.value)}
                  className="flex-1 h-10 px-3.5 rounded-xl bg-[#080D18] border border-[#1E293B] text-xs text-white placeholder-[#A7B3C7]/50 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={!customDistrict.trim()}
                  className="px-4 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-xs font-bold text-white transition-all cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Footer info */}
        <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] text-[#A7B3C7]">
          <span>
            Selected: <strong className="text-white">{currentLocation.formatted}</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-blue-400 hover:underline cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
