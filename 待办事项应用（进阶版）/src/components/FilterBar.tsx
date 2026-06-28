import React from 'react';
import { useTodoStore } from '../store/todoStore';
import { Priority, Category } from '../types/todo';

const FilterBar: React.FC = () => {
  const { filters, setFilters } = useTodoStore();

  return (
    <div className="flex flex-wrap gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
      <select
        value={filters.category}
        onChange={(e) => setFilters({ category: e.target.value as Category | 'all' })}
        className="border rounded px-2 py-1"
      >
        <option value="all">全部分类</option>
        <option value="work">工作</option>
        <option value="personal">个人</option>
        <option value="study">学习</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => setFilters({ priority: e.target.value as Priority | 'all' })}
        className="border rounded px-2 py-1"
      >
        <option value="all">全部优先级</option>
        <option value="low">低</option>
        <option value="medium">中</option>
        <option value="high">高</option>
      </select>

      <select
        value={filters.completed}
        onChange={(e) => setFilters({ completed: e.target.value as 'all' | 'completed' | 'active' })}
        className="border rounded px-2 py-1"
      >
        <option value="all">全部</option>
        <option value="completed">已完成</option>
        <option value="active">未完成</option>
      </select>
    </div>
  );
};

export default FilterBar;
