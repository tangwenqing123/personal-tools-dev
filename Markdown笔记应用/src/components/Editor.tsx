import { useCallback } from 'react';

interface EditorProps {
  content: string;
  onChange: (value: string) => void;
  title: string;
  onTitleChange: (value: string) => void;
}

export function Editor({ content, onChange, title, onTitleChange }: EditorProps) {
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newValue = content.substring(0, start) + '  ' + content.substring(end);
      onChange(newValue);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const selectedText = content.substring(start, end);
      const newValue = content.substring(0, start) + `**${selectedText}**` + content.substring(end);
      onChange(newValue);
    }

    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      window.dispatchEvent(new Event('beforeunload'));
      alert('笔记已自动保存');
    }
  }, [content, onChange]);

  return (
    <div className="h-full flex flex-col bg-dark-card">
      <input
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="笔记标题"
        className="bg-dark-card border-b border-gray-700 px-6 py-3 text-white text-lg font-medium focus:outline-none focus:border-blue-500 transition-colors"
      />
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="在这里输入 Markdown 内容..."
        className="flex-1 w-full bg-dark-card text-gray-200 p-6 font-mono text-sm resize-none focus:outline-none leading-relaxed"
        spellCheck={false}
      />
    </div>
  );
}
