"use client";

import React from 'react';
import { useEmergency } from '@/context/EmergencyContext';
import { useHapticFeedback } from '@/hooks/useHapticFeedback';

const TAGS = [
  'Chest Pain',
  'Accident',
  'Bleeding',
  'Breathing Difficulty',
  'Unconscious',
  'Other'
];

export const QuickReport = () => {
  const { state, dispatch } = useEmergency();
  const { triggerLight } = useHapticFeedback();

  const handleToggle = (tag: string) => {
    triggerLight();
    dispatch({ type: 'TOGGLE_TAG', payload: tag });
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <span className="font-semibold text-slate-800 dark:text-slate-100">Quick Symptoms</span>
      
      <div className="grid grid-cols-2 gap-2">
        {TAGS.map(tag => {
          const isSelected = state.reportTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => handleToggle(tag)}
              className={`p-3 rounded-xl text-sm font-medium transition-all text-left ${
                isSelected 
                  ? 'bg-accent text-white border-2 border-accent shadow-sm' 
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-slate-100 dark:border-slate-700'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="mt-2 text-sm text-slate-500">
        Selected: {state.reportTags.length === 0 ? 'None' : state.reportTags.join(', ')}
      </div>
    </div>
  );
};
