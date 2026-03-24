import { useState, useCallback } from 'react';
import { useEmergency } from '@/context/EmergencyContext';

export const useGeolocation = () => {
  const { dispatch } = useEmergency();
  const [isFetching, setIsFetching] = useState(false);

  const fetchLocation = useCallback(() => {
    setIsFetching(true);
    if (!navigator.geolocation) {
      dispatch({ type: 'SET_LOCATION_ERROR', payload: 'Geolocation is not supported by your browser' });
      setIsFetching(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        dispatch({
          type: 'SET_LOCATION',
          payload: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          },
        });
        setIsFetching(false);
      },
      (error) => {
        let errorMessage = 'Unable to retrieve location';
        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Location permission denied';
        }
        dispatch({ type: 'SET_LOCATION_ERROR', payload: errorMessage });
        setIsFetching(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, [dispatch]);

  return { fetchLocation, isFetching };
};
