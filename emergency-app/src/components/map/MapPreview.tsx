"use client";

import React from 'react';

interface MapPreviewProps {
  location: { latitude: number; longitude: number; accuracy: number } | null;
  isSearching: boolean;
  phase?: string;
}

const MAKURDI_HOSPITALS = [
  { id: 1, name: "Federal Medical Centre (FMC)", dist: "1.2 km", time: "3 mins" },
  { id: 2, name: "BSU Teaching Hospital", dist: "2.5 km", time: "6 mins" },
  { id: 3, name: "Madonna Hospital", dist: "3.1 km", time: "8 mins" },
  { id: 4, name: "Bishop Murray Medical Centre", dist: "4.0 km", time: "10 mins" }
];

export const MapPreview = ({ location, isSearching, phase = 'searching' }: MapPreviewProps) => {
  
  if (isSearching || !location) {
    return <div className="w-full h-full bg-slate-200/50 dark:bg-slate-800 animate-pulse rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-center text-xs text-slate-500 uppercase tracking-widest font-bold">Acquiring satellite lock...</div>;
  }

  const isAccepted = phase === 'accepted' || phase === 'en_route';

  return (
    <div className="w-full h-full flex justify-between gap-4 relative z-0">
      {/* Map visual abstraction */}
      <div className="w-1/3 bg-slate-100 dark:bg-slate-900 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 h-full">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94a3b8 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
        
        {/* User Location */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-accent opacity-50"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-accent border-[3px] border-white shadow-xl mt-[8px] ml-[8px]"></span>
        </div>
        
        {/* Responder Ambulance approaching */}
        {isAccepted && (
          <div className="absolute top-1/4 left-3/4 drop-shadow-md">
            <span className="text-2xl animate-bounce">🚑</span>
          </div>
        )}
      </div>

      {/* Hospital List Data specifically for Makurdi, Benue State */}
      <div className="w-2/3 flex flex-col gap-2 overflow-y-auto pr-1">
        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Closest Hospitals (Makurdi)</span>
        {MAKURDI_HOSPITALS.map((h, i) => (
          <div key={h.id} className={`p-2 rounded-lg border ${i === 0 && isAccepted ? 'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500/50' : 'bg-white dark:bg-slate-800/80 border-slate-100 dark:border-slate-700'} flex items-center justify-between shadow-sm`}>
            <div className="flex flex-col">
              <span className={`text-xs font-bold leading-tight ${i === 0 && isAccepted ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200'}`}>
                {h.name}
              </span>
              <span className="text-[10px] text-slate-400">{h.dist} away</span>
            </div>
            {i === 0 && isAccepted && <span className="text-[10px] bg-emerald-500 text-white px-2 py-1 rounded font-bold">DISPATCHED</span>}
            {!(i === 0 && isAccepted) && <span className="text-[10px] text-accent font-bold">{h.time}</span>}
          </div>
        ))}
      </div>
      
    </div>
  );
};
