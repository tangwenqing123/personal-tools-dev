import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import SearchBar from './components/SearchBar';
import StatsPanel from './components/StatsPanel';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">我的待办清单</h1>
        <StatsPanel />
        <AddTodo />
        <SearchBar />
        <FilterBar />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
