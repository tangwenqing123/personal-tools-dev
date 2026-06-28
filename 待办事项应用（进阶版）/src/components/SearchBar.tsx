import React from 'react';
import { useTodoStore } from '../store/todoStore';
import { Search } from 'lucide-react';

const SearchBar: React.FC = () => {
  const { searchKeyword, setSearchKeyword } = useTodoStore();
  return (
    <div className="relative mb-4">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input
        type="text"
        placeholder="搜索任务标题..."
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        className="w-full border rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default SearchBar;
