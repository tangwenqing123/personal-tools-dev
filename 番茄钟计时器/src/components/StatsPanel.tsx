interface StatsPanelProps {
  todayCount: number;
  weekCount: number;
}

export function StatsPanel({ todayCount, weekCount }: StatsPanelProps) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-8">
      <div className="bg-gray-800/50 rounded-xl p-5 text-center">
        <div className="text-3xl font-bold text-white mb-1">{todayCount}</div>
        <div className="text-gray-400 text-sm">今日完成</div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-5 text-center">
        <div className="text-3xl font-bold text-white mb-1">{weekCount}</div>
        <div className="text-gray-400 text-sm">本周完成</div>
      </div>
    </div>
  );
}
