import React from 'react';
import { useStats } from '../store/todoStore';

const StatsPanel: React.FC = () => {
  const { total, completed, active, priorityCounts } = useStats();
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
      <div className="bg-blue-50 p-3 rounded-lg text-center">
        <div className="text-2xl font-bold">{total}</div>
        <div className="text-sm text-gray-600">总任务</div>
      </div>
      <div className="bg-green-50 p-3 rounded-lg text-center">
        <div className="text-2xl font-bold">{completed}</div>
        <div className="text-sm text-gray-600">已完成</div>
      </div>
      <div className="bg-yellow-50 p-3 rounded-lg text-center">
        <div className="text-2xl font-bold">{active}</div>
        <div className="text-sm text-gray-600">未完成</div>
      </div>
      <div className="bg-red-50 p-3 rounded-lg text-center col-span-2 md:col-span-2">
        <div className="text-sm">优先级：低 {priorityCounts.low} / 中 {priorityCounts.medium} / 高 {priorityCounts.high}</div>
      </div>
    </div>
  );
};

export default StatsPanel;
