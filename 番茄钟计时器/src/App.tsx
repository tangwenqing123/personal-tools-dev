import { useEffect, useCallback, useState } from 'react';
import { TimerDisplay } from './components/TimerDisplay';
import { TimerControls } from './components/TimerControls';
import { DurationSettings } from './components/DurationSettings';
import { StatsPanel } from './components/StatsPanel';
import { NotificationPrompt } from './components/NotificationPrompt';
import { useTimer } from './hooks/useTimer';
import { useNotification } from './hooks/useNotification';
import { useSound } from './hooks/useSound';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getTodayKey, getWeekKey } from './utils/dateHelpers';
import { formatTime } from './utils/formatTime';
import type { TimerMode, PomodoroStats, TimerSettings } from './types/timer';

const DEFAULT_WORK_DURATION = 25;
const DEFAULT_REST_DURATION = 5;

const defaultStats: PomodoroStats = {
  totalCount: 0,
  dailyCounts: {},
  weeklyCounts: {},
};

const defaultSettings: TimerSettings = {
  workDuration: DEFAULT_WORK_DURATION,
  restDuration: DEFAULT_REST_DURATION,
};

function App() {
  const [settings, setSettings] = useLocalStorage<TimerSettings>('pomodoro-settings', defaultSettings);
  const [stats, setStats] = useLocalStorage<PomodoroStats>('pomodoro-stats', defaultStats);
  
  const { permission, requestPermission, sendNotification } = useNotification();
  const { playSound } = useSound();
  
  const [todayCount, setTodayCount] = useState(0);
  const [weekCount, setWeekCount] = useState(0);

  const updateCounts = useCallback(() => {
    const todayKey = getTodayKey();
    const weekKey = getWeekKey();
    setTodayCount(stats.dailyCounts[todayKey] || 0);
    setWeekCount(stats.weeklyCounts[weekKey] || 0);
  }, [stats]);

  useEffect(() => {
    updateCounts();
  }, [updateCounts]);

  const handleComplete = useCallback((mode: TimerMode) => {
    if (mode === 'work') {
      const todayKey = getTodayKey();
      const weekKey = getWeekKey();
      
      setStats(prev => ({
        ...prev,
        totalCount: prev.totalCount + 1,
        dailyCounts: {
          ...prev.dailyCounts,
          [todayKey]: (prev.dailyCounts[todayKey] || 0) + 1,
        },
        weeklyCounts: {
          ...prev.weeklyCounts,
          [weekKey]: (prev.weeklyCounts[weekKey] || 0) + 1,
        },
      }));
      
      sendNotification('番茄钟', '时间到了，该休息了！');
      playSound();
    } else {
      sendNotification('番茄钟', '休息结束，开始工作吧！');
      playSound();
    }
  }, [sendNotification, playSound, setStats]);

  const { mode, timeLeft, isActive, start, pause, reset } = useTimer({
    workDuration: settings.workDuration,
    restDuration: settings.restDuration,
    onComplete: handleComplete,
  });

  useEffect(() => {
    updateCounts();
  }, [stats]);

  useEffect(() => {
    if (isActive) {
      document.title = `(${formatTime(timeLeft)}) 番茄钟`;
    } else {
      document.title = '番茄钟';
    }

    return () => {
      document.title = '番茄钟';
    };
  }, [timeLeft, isActive]);

  const handleWorkDurationChange = (value: number) => {
    setSettings(prev => ({ ...prev, workDuration: value }));
  };

  const handleRestDurationChange = (value: number) => {
    setSettings(prev => ({ ...prev, restDuration: value }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">番茄钟</h1>
          <p className="text-gray-500">专注工作，高效休息</p>
        </div>

        <div className="bg-[#1e1e1e] rounded-3xl p-8 shadow-2xl">
          <TimerDisplay timeLeft={timeLeft} mode={mode} />
          <TimerControls
            isActive={isActive}
            onStart={start}
            onPause={pause}
            onReset={reset}
          />
        </div>

        <StatsPanel todayCount={todayCount} weekCount={weekCount} />

        <DurationSettings
          workDuration={settings.workDuration}
          restDuration={settings.restDuration}
          onWorkDurationChange={handleWorkDurationChange}
          onRestDurationChange={handleRestDurationChange}
          disabled={isActive}
        />

        <div className="flex justify-center mt-6">
          <NotificationPrompt permission={permission} onRequest={requestPermission} />
        </div>
      </div>
    </div>
  );
}

export default App;
