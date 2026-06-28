import { Trash2 } from 'lucide-react';
import type { Note } from '../types/note';

interface NoteItemProps {
  note: Note;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
}

export function NoteItem({ note, isActive, onClick, onDelete }: NoteItemProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`flex items-center justify-between p-3 cursor-pointer transition-colors group ${
        isActive
          ? 'bg-blue-500/20 border-l-4 border-blue-500'
          : 'hover:bg-gray-800 border-l-4 border-transparent'
      }`}
      onClick={onClick}
    >
      <div className="flex-1 min-w-0">
        <h3 className="text-gray-200 font-medium truncate text-sm">{note.title}</h3>
        <p className="text-gray-500 text-xs mt-1">{formatDate(note.updatedAt)}</p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (window.confirm('确定要删除这条笔记吗？')) {
            onDelete();
          }
        }}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-all"
        title="删除笔记"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
