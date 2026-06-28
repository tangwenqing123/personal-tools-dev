import { useState, useMemo } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { NoteItem } from './NoteItem';
import type { Note } from '../types/note';
import { useDebounce } from '../hooks/useDebounce';

interface NoteListProps {
  notes: Note[];
  currentNoteId: string | null;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onNewNote: () => void;
}

export function NoteList({ notes, currentNoteId, onSelectNote, onDeleteNote, onNewNote }: NoteListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 200);

  const filteredNotes = useMemo(() => {
    if (!debouncedSearch.trim()) return notes;
    const query = debouncedSearch.toLowerCase();
    return notes.filter((note) =>
      note.title.toLowerCase().includes(query)
    );
  }, [notes, debouncedSearch]);

  return (
    <div className="h-full flex flex-col bg-dark-card border-r border-gray-800">
      <div className="p-4 border-b border-gray-700">
        <div className="flex gap-2 mb-4">
          <h2 className="text-white font-semibold text-lg flex-1">我的笔记</h2>
          <button
            onClick={onNewNote}
            className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
            title="新建笔记"
          >
            <Plus size={20} />
          </button>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索笔记..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-8 py-2 text-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        {filteredNotes.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            {searchQuery ? '未找到匹配的笔记' : '暂无笔记'}
          </div>
        ) : (
          filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              isActive={note.id === currentNoteId}
              onClick={() => onSelectNote(note.id)}
              onDelete={() => onDeleteNote(note.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
