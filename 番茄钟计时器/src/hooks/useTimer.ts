import { useState, useCallback, useEffect, useRef } from 'react';
import type { TimerMode } from '../types/timer';

interface UseTimerProps {
  workDuration: number;
  restDuration: number;
  onComplete?: (mode: TimerMode) => void;
}

export function useTimer({ workDuration, restDuration, onComplete }: UseTimerProps) {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(workDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
    setTimeLeft(mode === 'work' ? workDuration * 60 : restDuration * 60);
  }, [mode, workDuration, restDuration]);

  const start = useCallback(() => {
    if (isActive) return;
    setIsActive(true);
  }, [isActive]);

  const pause = useCallback(() => {
    setIsActive(false);
  }, []);

  const toggle = useCallback(() => {
    setIsActive(prev => !prev);
  }, []);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(newMode === 'work' ? workDuration * 60 : restDuration * 60);
  }, [workDuration, restDuration]);

  const setDuration = useCallback((newWorkDuration: number, newRestDuration: number) => {
    const newTime = mode === 'work' ? newWorkDuration * 60 : newRestDuration * 60;
    setTimeLeft(newTime);
  }, [mode]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (onComplete) {
        onComplete(mode);
      }
      const newMode: TimerMode = mode === 'work' ? 'rest' : 'work';
      setMode(newMode);
      setTimeLeft(newMode === 'work' ? workDuration * 60 : restDuration * 60);
      setIsActive(true);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive, timeLeft, mode, workDuration, restDuration, onComplete]);

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(mode === 'work' ? workDuration * 60 : restDuration * 60);
    }
  }, [workDuration, restDuration, mode, isActive]);

  return {
    mode,
    timeLeft,
    isActive,
    start,
    pause,
    reset,
    toggle,
    switchMode,
    setDuration,
  };
}
