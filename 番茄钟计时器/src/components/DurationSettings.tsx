interface DurationSettingsProps {
  workDuration: number;
  restDuration: number;
  onWorkDurationChange: (value: number) => void;
  onRestDurationChange: (value: number) => void;
  disabled?: boolean;
}

export function DurationSettings({
  workDuration,
  restDuration,
  onWorkDurationChange,
  onRestDurationChange,
  disabled = false,
}: DurationSettingsProps) {
  const handleWorkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, parseInt(e.target.value) || 1);
    onWorkDurationChange(value);
  };

  const handleRestChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, parseInt(e.target.value) || 1);
    onRestDurationChange(value);
  };

  return (
    <div className="bg-gray-800/50 rounded-2xl p-6 mt-8">
      <h3 className="text-lg font-medium text-gray-300 mb-6 text-center">时长设置</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="flex justify-between text-gray-400 text-sm">
            <span>工作时长</span>
            <span className="text-white font-mono">{workDuration} 分钟</span>
          </label>
          <input
            type="range"
            min="1"
            max="60"
            value={workDuration}
            onChange={handleWorkChange}
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <input
            type="number"
            min="1"
            max="60"
            value={workDuration}
            onChange={handleWorkChange}
            disabled={disabled}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white font-mono focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-3">
          <label className="flex justify-between text-gray-400 text-sm">
            <span>休息时长</span>
            <span className="text-white font-mono">{restDuration} 分钟</span>
          </label>
          <input
            type="range"
            min="1"
            max="30"
            value={restDuration}
            onChange={handleRestChange}
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <input
            type="number"
            min="1"
            max="30"
            value={restDuration}
            onChange={handleRestChange}
            disabled={disabled}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white font-mono focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
