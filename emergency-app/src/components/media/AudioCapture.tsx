"use client";

import React from 'react';
import { useMediaRecorder } from '@/hooks/useMediaRecorder';
import { useEmergency } from '@/context/EmergencyContext';
import { Mic, Square, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const AudioCapture = () => {
  const { startRecording, stopRecording, isRecording, mediaBlob, error } = useMediaRecorder({ audio: true });
  const { dispatch, state } = useEmergency();

  const handleSave = () => {
    if (mediaBlob) {
      dispatch({ type: 'SET_AUDIO', payload: mediaBlob });
    }
  };

  const clearAudio = () => {
    dispatch({ type: 'SET_AUDIO', payload: new Blob() }); // resetting hack for now, would be better to do null but Blob is safe
  };

  if (state.audioBlob && state.audioBlob.size > 0) {
    return (
      <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl w-full">
        <div className="flex items-center gap-3">
          <Mic className="text-accent w-6 h-6" />
          <span className="font-medium text-slate-800 dark:text-slate-200">Audio ready to send</span>
        </div>
        <Button variant="ghost" size="sm" onClick={clearAudio} className="text-emergency">
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-slate-800 dark:text-slate-100">Attach Voice Note</span>
        {isRecording && (
          <span className="flex items-center text-emergency text-sm font-medium animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emergency mr-2"></span>
            Recording...
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {!isRecording && !mediaBlob && (
          <Button variant="secondary" className="flex-1 gap-2" onClick={startRecording}>
            <Mic className="w-5 h-5" /> Start Recording
          </Button>
        )}
        
        {isRecording && (
          <Button variant="danger" className="flex-1 gap-2" onClick={stopRecording}>
            <Square className="w-5 h-5 fill-current" /> Stop
          </Button>
        )}
        
        {!isRecording && mediaBlob && state.audioBlob?.size === 0 && (
          <Button variant="primary" className="flex-1" onClick={handleSave}>
            Attach
          </Button>
        )}
      </div>

      {error && <p className="text-sm text-emergency mt-1">{error}</p>}
    </div>
  );
};
