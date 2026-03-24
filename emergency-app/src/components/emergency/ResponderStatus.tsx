"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useEmergency } from '@/context/EmergencyContext';
import { Activity, Ambulance, CheckCircle, ShieldAlert } from 'lucide-react';

type ResponderPhase = 'searching' | 'contacted' | 'accepted' | 'en_route';

export const ResponderStatus = () => {
  const { state } = useEmergency();
  const [phase, setPhase] = useState<ResponderPhase>('searching');

  // Simulate progress
  useEffect(() => {
    if (state.status !== 'idle') {
      const t1 = setTimeout(() => setPhase('contacted'), 3000);
      const t2 = setTimeout(() => setPhase('accepted'), 6000);
      const t3 = setTimeout(() => setPhase('en_route'), 10000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [state.status]);

  const getPhaseConfig = () => {
    switch(phase) {
      case 'searching':
        return {
          icon: <Activity className="w-6 h-6 text-amber-500 animate-pulse" />,
          title: "Searching for responders...",
          color: "border-amber-500/30 bg-amber-50 dark:bg-amber-900/10"
        };
      case 'contacted':
        return {
          icon: <ShieldAlert className="w-6 h-6 text-accent animate-pulse" />,
          title: "Contacting City General...",
          color: "border-accent/30 bg-accent/5 dark:bg-accent/10"
        };
      case 'accepted':
        return {
          icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
          title: "Hospital accepted request",
          color: "border-emerald-500/30 bg-emerald-50 dark:bg-emerald-900/10"
        };
      case 'en_route':
        return {
          icon: <Ambulance className="w-6 h-6 text-emerald-500" />,
          title: "Responder En Route",
          color: "border-emerald-500/30 bg-emerald-50 dark:bg-emerald-900/10"
        };
    }
  };

  const config = getPhaseConfig();

  return (
    <motion.div 
      key={phase}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`p-4 mt-2 rounded-2xl border-2 shadow-sm flex items-center gap-3 ${config.color}`}
    >
      <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm">
        {config.icon}
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-slate-800 dark:text-slate-100">{config.title}</span>
        {phase === 'en_route' && (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">ETA: ~4 mins</span>
        )}
      </div>
    </motion.div>
  );
};
