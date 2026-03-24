"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmergency } from '@/context/EmergencyContext';
import { useGeolocation } from '@/hooks/useGeolocation';
import { MapPin, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MapPreview } from '../map/MapPreview';
import { ResponderStatus } from './ResponderStatus';
import { Button } from '../ui/Button';

export const ActivationFlow = () => {
  const { state, cancelEmergency } = useEmergency();
  const { fetchLocation, isFetching } = useGeolocation();

  // Optimistically request location immediately when entering flow
  useEffect(() => {
    if (!state.location && !state.locationError && !isFetching && state.status !== 'idle') {
      fetchLocation();
    }
  }, [state.location, state.locationError, state.status, isFetching, fetchLocation]);

  const handleCancel = () => {
    const confirm = window.confirm('Are you sure you want to cancel the emergency request?');
    if (confirm) {
      cancelEmergency();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col w-full max-w-md mx-auto h-full px-4 pt-6 pb-20 justify-start"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emergency"></span>
          </span>
          <h2 className="text-xl font-bold text-emergency dark:text-red-400">Emergency Active</h2>
        </div>
      </div>

      {/* Location Status Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 mb-4">
        <div className="flex items-center gap-3">
          {isFetching ? (
            <Loader2 className="w-6 h-6 text-accent animate-spin" />
          ) : state.locationError ? (
            <AlertTriangle className="w-6 h-6 text-amber-500" />
          ) : state.location ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          ) : (
            <MapPin className="w-6 h-6 text-slate-400" />
          )}

          <div className="flex-col flex">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {isFetching ? 'Locating you...' : state.locationError ? 'Location Error' : 'Location Secured'}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {isFetching
                ? 'Getting precise coordinates'
                : state.locationError
                ? state.locationError
                : `Accurate to ${Math.round(state.location?.accuracy || 0)}m`}
            </span>
          </div>
        </div>
        
        <div className="mt-4 rounded-xl overflow-hidden h-32 relative bg-slate-100 dark:bg-slate-900">
          <MapPreview location={state.location} isSearching={isFetching} />
        </div>
      </div>

      {/* Responder Status System */}
      <ResponderStatus />

      <div className="mt-auto pt-6 w-full flex space-x-3">
        <Button variant="outline" className="flex-1" onClick={handleCancel}>
          Cancel
        </Button>
      </div>
    </motion.div>
  );
};
