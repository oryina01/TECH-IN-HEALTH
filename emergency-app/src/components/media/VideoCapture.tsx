"use client";

import React, { useRef, useEffect } from 'react';
import { useMediaRecorder } from '@/hooks/useMediaRecorder';
import { useEmergency } from '@/context/EmergencyContext';
import { Video, Square, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const VideoCapture = () => {
  const { startRecording, stopRecording, isRecording, mediaBlob, error } = useMediaRecorder({ video: { facingMode: 'environment' }, audio: true });
  const { dispatch, state } = useEmergency();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Constraints: auto-stop after 30 seconds
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording) {
      timer = setTimeout(() => {
        stopRecording();
      }, 30000);
    }
    return () => clearTimeout(timer);
  }, [isRecording, stopRecording]);

  const handleSave = () => {
    if (mediaBlob) {
      dispatch({ type: 'SET_VIDEO', payload: mediaBlob });
    }
  };

  const clearVideo = () => {
    dispatch({ type: 'SET_VIDEO', payload: new Blob() });
  };

  // Simplified view for when video is attached
  if (state.videoBlob && state.videoBlob.size > 0) {
    return (
      <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl w-full">
        <div className="flex items-center gap-3">
          <Video className="text-accent w-6 h-6" />
          <span className="font-medium text-slate-800 dark:text-slate-200">Video ready to send</span>
        </div>
        <Button variant="ghost" size="sm" onClick={clearVideo} className="text-emergency">
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-slate-800 dark:text-slate-100">Attach Video Clip</span>
        {isRecording && (
          <span className="text-emergency text-sm font-medium animate-pulse">Recording (Max 30s)</span>
        )}
      </div>

      {isRecording && (
        <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden mb-2">
           {/* In a real implementation, we'd hook up streamRef to a video srcObject here to show live preview */}
           <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-white/50 text-sm">Camera active...</span>
           </div>
        </div>
      )}

      <div className="flex gap-3">
        {!isRecording && !mediaBlob && (
          <Button variant="secondary" className="flex-1 gap-2" onClick={startRecording}>
            <Video className="w-5 h-5" /> Record Video
          </Button>
        )}
        
        {isRecording && (
          <Button variant="danger" className="flex-1 gap-2" onClick={stopRecording}>
            <Square className="w-5 h-5 fill-current" /> Stop
          </Button>
        )}
        
        {!isRecording && mediaBlob && state.videoBlob?.size === 0 && (
          <Button variant="primary" className="flex-1" onClick={handleSave}>
            Attach
          </Button>
        )}
      </div>

      {error && <p className="text-sm text-emergency mt-1">{error}</p>}
    </div>
  );
};
