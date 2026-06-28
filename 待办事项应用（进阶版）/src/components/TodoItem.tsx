import React, { useState } from 'react';
import { Todo } from '../types/todo';
import { useTodoStore } from '../store/todoStore';
import { format, isBefore, startOfToday } from 'date-fns';
import { Trash2, Edit, CheckCircle, Circle } from 'lucide-react';
import EditTodoModal from './EditTodoModal';

const priorityColor = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

const categoryMap = { work: '工作', personal: '个人', study: '学习' };

const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { toggleComplete, deleteTodo } = useTodoStore();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const isOverdue = !todo.completed && isBefore(new Date(todo.dueDate), startOfToday());

  return (
    <>
      <div className={`border rounded-lg p-4 mb-3 transition hover:shadow-md ${todo.completed ? 'bg-gray-50' : 'bg-white'}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <button onClick={() => toggleComplete(todo.id)} className="mt-1">
              {todo.completed ? <CheckCircle className="text-green-600 w-5 h-5" /> : <Circle className="text-gray-400 w-5 h-5" />}
            </button>
            <div className="flex-1">
              <h3 className={`font-semibold ${todo.completed ? 'line-through text-gray-500' : ''}`}>{todo.title}</h3>
              {todo.description && <p className="text-gray-600 text-sm mt-1">{todo.description}</p>}
              <div className="flex flex-wrap gap-2 mt-2 text-xs">
                <span className={`px-2 py-1 rounded ${priorityColor[todo.priority]}`}>
                  优先级：{todo.priority === 'low' ? '低' : todo.priority === 'medium' ? '中' : '高'}
                </span>
                <span className="bg-gray-100 px-2 py-1 rounded">分类：{categoryMap[todo.category]}</span>
                <span className={`px-2 py-1 rounded ${isOverdue ? 'bg-red-100 text-red-600' : 'bg-gray-100'}`}>
                  截止：{format(new Date(todo.dueDate), 'yyyy-MM-dd')} {isOverdue && '(过期)'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIsEditOpen(true)} className="text-blue-600 hover:text-blue-800">
              <Edit className="w-4 h-4" />
            </button>
            <button onClick={() => { if (confirm('确认删除该任务？')) deleteTodo(todo.id); }} className="text-red-600 hover:text-red-800">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <EditTodoModal todo={todo} isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} />
    </>
  );
};

export default TodoItem;
