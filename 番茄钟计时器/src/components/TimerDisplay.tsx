import { formatTime } from '../utils/formatTime';
import type { TimerMode } from '../types/timer';

interface TimerDisplayProps {
  timeLeft: number;
  mode: TimerMode;
}

export function TimerDisplay({ timeLeft, mode }: TimerDisplayProps) {
  return (
    <div className="text-center">
      <div className="text-2xl font-medium text-gray-400 mb-4 uppercase tracking-wider">
        {mode === 'work' ? '工作时间' : '休息时间'}
      </div>
      <div className="text-8xl md:text-9xl font-mono font-bold text-white tracking-tight">
        {formatTime(timeLeft)}
      </div>
      <div className="mt-4">
        <span className={`inline-block w-3 h-3 rounded-full ${mode === 'work' ? 'bg-red-500' : 'bg-green-500'} animate-pulse`} />
      </div>
    </div>
  );
}
