"use client";

import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export type EmergencyStatus = 'idle' | 'initiating' | 'active' | 'resolved';

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export interface EmergencyState {
  status: EmergencyStatus;
  location: LocationData | null;
  locationError: string | null;
  audioBlob: Blob | null;
  videoBlob: Blob | null;
  reportTags: string[];
  reportText: string;
  lowDataMode: boolean;
}

type Action =
  | { type: 'SET_STATUS'; payload: EmergencyStatus }
  | { type: 'SET_LOCATION'; payload: LocationData }
  | { type: 'SET_LOCATION_ERROR'; payload: string }
  | { type: 'SET_AUDIO'; payload: Blob }
  | { type: 'SET_VIDEO'; payload: Blob }
  | { type: 'TOGGLE_TAG'; payload: string }
  | { type: 'SET_REPORT_TEXT'; payload: string }
  | { type: 'TOGGLE_LOW_DATA_MODE' }
  | { type: 'RESET' };

const initialState: EmergencyState = {
  status: 'idle',
  location: null,
  locationError: null,
  audioBlob: null,
  videoBlob: null,
  reportTags: [],
  reportText: '',
  lowDataMode: false,
};

const reducer = (state: EmergencyState, action: Action): EmergencyState => {
  switch (action.type) {
    case 'SET_STATUS':
      return { ...state, status: action.payload };
    case 'SET_LOCATION':
      return { ...state, location: action.payload, locationError: null };
    case 'SET_LOCATION_ERROR':
      return { ...state, locationError: action.payload };
    case 'SET_AUDIO':
      return { ...state, audioBlob: action.payload };
    case 'SET_VIDEO':
      return { ...state, videoBlob: action.payload };
    case 'TOGGLE_TAG':
      return {
        ...state,
        reportTags: state.reportTags.includes(action.payload)
          ? state.reportTags.filter(t => t !== action.payload)
          : [...state.reportTags, action.payload],
      };
    case 'SET_REPORT_TEXT':
      return { ...state, reportText: action.payload };
    case 'TOGGLE_LOW_DATA_MODE':
      return { ...state, lowDataMode: !state.lowDataMode };
    case 'RESET':
      return { ...initialState, lowDataMode: state.lowDataMode };
    default:
      return state;
  }
};

interface EmergencyContextProps {
  state: EmergencyState;
  dispatch: React.Dispatch<Action>;
  triggerEmergency: () => void;
  cancelEmergency: () => void;
}

const EmergencyContext = createContext<EmergencyContextProps | undefined>(undefined);

export const EmergencyProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const triggerEmergency = () => {
    dispatch({ type: 'SET_STATUS', payload: 'initiating' });
    // In a real app, API calls would happen here
  };

  const cancelEmergency = () => {
    dispatch({ type: 'RESET' });
  };

  return (
    <EmergencyContext.Provider value={{ state, dispatch, triggerEmergency, cancelEmergency }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};
