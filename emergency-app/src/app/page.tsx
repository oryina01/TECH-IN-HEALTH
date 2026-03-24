"use client";

import React from 'react';
import { useEmergency } from '@/context/EmergencyContext';
import { TriggerButton } from '@/components/emergency/TriggerButton';
import { ActivationFlow } from '@/components/emergency/ActivationFlow';
import { AudioCapture } from '@/components/media/AudioCapture';
import { VideoCapture } from '@/components/media/VideoCapture';
import { QuickReport } from '@/components/media/QuickReport';
import { Wifi, WifiOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { state, dispatch } = useEmergency();

  const isLowData = state.lowDataMode;

  return (
    <main className="flex-1 flex flex-col justify-start relative">
      {/* Top Bar for header and toggle */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 pointer-events-none pb-0">
         <span className="font-bold text-2xl tracking-tighter text-slate-900 dark:text-slate-100 italic pointer-events-auto">
            3MTT SOS Services
         </span>
         
         <button 
           onClick={() => dispatch({ type: 'TOGGLE_LOW_DATA_MODE' })}
           className={`pointer-events-auto flex items-center justify-center p-2 rounded-full transition-colors ${
             isLowData 
               ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800' 
               : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 shadow-sm'
           }`}
           aria-label="Toggle Low Data Mode"
         >
           {isLowData ? <WifiOff size={20} /> : <Wifi size={20} />}
         </button>
      </div>

      <AnimatePresence mode="wait">
        {state.status === 'idle' ? (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col flex-1 pt-12 px-4 pb-8 overflow-y-auto"
          >
            <TriggerButton />
            
            <div className="mt-8 space-y-6 max-w-sm mx-auto w-full pb-10">
              <div className="bg-white dark:bg-slate-800/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-5">Optional Context</h3>
                
                <div className="space-y-6">
                  <AudioCapture />
                  
                  {!isLowData && (
                    <>
                      <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />
                      <VideoCapture />
                    </>
                  )}
                  
                  <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />
                  <QuickReport />
                </div>
              </div>
            </div>
            
            {isLowData && (
              <p className="text-center text-xs text-amber-600 dark:text-amber-500 font-medium pb-4">
                Low Data Mode Active • Video recording disabled
              </p>
            )}
          </motion.div>
        ) : (
          <ActivationFlow key="active" />
        )}
      </AnimatePresence>
    </main>
  );
}
