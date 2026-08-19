import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/apiService';

export function useMicrogridData() {
  const [data, setData] = useState(() => apiService.getCurrentState());

  useEffect(() => {
    // Start central polling
    apiService.start();

    // Subscribe to state updates
    const unsubscribe = apiService.subscribe((latestState) => {
      setData({ ...latestState });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const toggleEmergencyLoadShed = useCallback((enable) => {
    apiService.setEmergencyLoadShed(enable);
  }, []);

  const toggleCircuit = useCallback((circuitId, targetState) => {
    apiService.toggleCircuit(circuitId, targetState);
  }, []);

  const applyOptimization = useCallback((optId) => {
    apiService.applyOptimization(optId);
  }, []);

  const updateWhatIf = useCallback((params) => {
    apiService.updateWhatIf(params);
  }, []);

  const setPreset = useCallback((preset) => {
    apiService.setPreset(preset);
  }, []);

  const calculateWhatIf = useCallback((irr, dem) => {
    return apiService.calculateWhatIfProjection(irr, dem);
  }, []);

  return {
    ...data,
    toggleEmergencyLoadShed,
    toggleCircuit,
    applyOptimization,
    updateWhatIf,
    setPreset,
    calculateWhatIf,
  };
}
