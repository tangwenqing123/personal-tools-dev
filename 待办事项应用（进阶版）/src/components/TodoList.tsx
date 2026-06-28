import React from 'react';
import { useFilteredTodos } from '../store/todoStore';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const filteredTodos = useFilteredTodos();
  if (filteredTodos.length === 0) {
    return <div className="text-center text-gray-500 py-8">暂无任务，添加一条吧~</div>;
  }
  return (
    <div>
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
