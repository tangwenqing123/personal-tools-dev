import { useState, useCallback, useEffect } from 'react';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { NoteList } from './components/NoteList';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Note } from './types/note';
import { sampleNotes } from './utils/sampleNotes';

const STORAGE_KEY = 'markdown-notes';

function App() {
  const [notes, setNotes] = useLocalStorage<Note[]>(STORAGE_KEY, sampleNotes);
  const [currentNoteId, setCurrentNoteId] = useState<string | null>(notes[0]?.id || null);

  const currentNote = notes.find((note) => note.id === currentNoteId) || null;

  useEffect(() => {
    if (notes.length > 0 && !currentNoteId) {
      setCurrentNoteId(notes[0].id);
    }
  }, [notes, currentNoteId]);

  const handleNewNote = useCallback(() => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '未命名笔记',
      content: '',
      updatedAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setCurrentNoteId(newNote.id);
  }, [setNotes]);

  const handleSelectNote = useCallback((id: string) => {
    setCurrentNoteId(id);
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const newNotes = prev.filter((note) => note.id !== id);
      
      if (currentNoteId === id) {
        if (newNotes.length > 0) {
          setCurrentNoteId(newNotes[0].id);
        } else {
          handleNewNote();
        }
      }
      
      return newNotes;
    });
  }, [currentNoteId, handleNewNote, setNotes]);

  const handleContentChange = useCallback((content: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === currentNoteId
          ? { ...note, content, updatedAt: Date.now() }
          : note
      )
    );
  }, [currentNoteId, setNotes]);

  const handleTitleChange = useCallback((title: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === currentNoteId
          ? { ...note, title, updatedAt: Date.now() }
          : note
      )
    );
  }, [currentNoteId, setNotes]);

  return (
    <div className="h-screen flex flex-col md:flex-row bg-dark-bg text-dark-text">
      <div className="w-full md:w-80 flex-shrink-0">
        <NoteList
          notes={notes}
          currentNoteId={currentNoteId}
          onSelectNote={handleSelectNote}
          onDeleteNote={handleDeleteNote}
          onNewNote={handleNewNote}
        />
      </div>
      <div className="flex-1 flex flex-col md:flex-row min-h-[400px] md:min-h-0">
        <div className="flex-1 min-h-[300px] md:min-h-0">
          {currentNote ? (
            <Editor
              content={currentNote.content}
              onChange={handleContentChange}
              title={currentNote.title}
              onTitleChange={handleTitleChange}
            />
          ) : (
            <div className="h-full flex items-center justify-center bg-dark-card">
              <p className="text-gray-500">选择或创建一个笔记开始编辑</p>
            </div>
          )}
        </div>
        <div className="flex-1 min-h-[300px] md:min-h-0 border-t md:border-t-0 md:border-l border-gray-700">
          {currentNote ? (
            <Preview content={currentNote.content} />
          ) : (
            <div className="h-full flex items-center justify-center bg-dark-card">
              <p className="text-gray-500">预览区域</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
