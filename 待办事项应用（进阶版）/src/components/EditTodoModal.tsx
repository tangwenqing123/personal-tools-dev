import React, { useState, useEffect } from 'react';
import { Todo, Priority, Category } from '../types/todo';
import { useTodoStore } from '../store/todoStore';

interface Props {
  todo: Todo;
  isOpen: boolean;
  onClose: () => void;
}

const EditTodoModal: React.FC<Props> = ({ todo, isOpen, onClose }) => {
  const updateTodo = useTodoStore((state) => state.updateTodo);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');
  const [category, setCategory] = useState(todo.category);
  const [priority, setPriority] = useState(todo.priority);
  const [dueDate, setDueDate] = useState(todo.dueDate);

  useEffect(() => {
    if (isOpen) {
      setTitle(todo.title);
      setDescription(todo.description || '');
      setCategory(todo.category);
      setPriority(todo.priority);
      setDueDate(todo.dueDate);
    }
  }, [isOpen, todo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    updateTodo(todo.id, {
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      priority,
      dueDate,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-bold mb-4">编辑任务</h2>
        <form onSubmit={handleSubmit}>
          <input className="border rounded w-full p-2 mb-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="标题" required />
          <input className="border rounded w-full p-2 mb-2" value={description} onChange={e => setDescription(e.target.value)} placeholder="描述" />
          <select className="border rounded w-full p-2 mb-2" value={category} onChange={e => setCategory(e.target.value as Category)}>
            <option value="work">工作</option><option value="personal">个人</option><option value="study">学习</option>
          </select>
          <select className="border rounded w-full p-2 mb-2" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            <option value="low">低</option><option value="medium">中</option><option value="high">高</option>
          </select>
          <input type="date" className="border rounded w-full p-2 mb-4" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">取消</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">保存</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTodoModal;
