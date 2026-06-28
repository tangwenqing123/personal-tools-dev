interface TimerControlsProps {
  isActive: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function TimerControls({ isActive, onStart, onPause, onReset }: TimerControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={onReset}
        className="px-6 py-3 rounded-full bg-gray-700 hover:bg-gray-600 text-white font-medium transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="重置"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
      <button
        onClick={isActive ? onPause : onStart}
        className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-lg transition-all duration-200 hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl"
        aria-label={isActive ? "暂停" : "开始"}
      >
        <svg className={`w-8 h-8 mx-auto ${isActive ? '' : ''}`} fill="currentColor" viewBox="0 0 24 24">
          {isActive ? (
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
      </button>
    </div>
  );
}
