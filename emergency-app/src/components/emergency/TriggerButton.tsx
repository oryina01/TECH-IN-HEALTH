"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useEmergency } from '@/context/EmergencyContext';
import { useHapticFeedback } from '@/hooks/useHapticFeedback';

export const TriggerButton = () => {
  const { triggerEmergency } = useEmergency();
  const { triggerImpact } = useHapticFeedback();

  const handlePress = () => {
    triggerImpact();
    triggerEmergency();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto p-4 flex-1 mt-10">
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Pulse Background */}
        <motion.div
          className="absolute w-full h-full bg-emergency/20 rounded-full"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-5/6 h-5/6 bg-emergency/30 rounded-full"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.2 }}
        />

        {/* The Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePress}
          className="relative z-10 w-48 h-48 bg-emergency rounded-full text-white font-bold text-3xl md:text-3xl shadow-2xl flex flex-col items-center justify-center select-none ring-4 ring-emergency/50 focus:outline-none"
          aria-label="Request 3MTT SOS Services"
        >
          <span className="mb-1 text-5xl">🚨</span>
          <br/>
          <span>3MTT SOS</span>
          <span className="text-sm font-normal opacity-80 mt-1">SERVICES</span>
        </motion.button>
      </div>

      <p className="mt-12 text-center text-slate-500 font-medium text-lg dark:text-slate-400">
        Tap to request immediate medical help.
      </p>
    </div>
  );
};
