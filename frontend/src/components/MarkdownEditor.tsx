import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const MarkdownEditor = ({ value, onChange }: Props) => {
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between bg-gray-50 dark:bg-card px-3 py-2 text-sm">
        <div className="font-medium">Markdown</div>
        <div className="flex gap-2">
          <button onClick={() => setMode('edit')} className={`px-2 py-1 rounded ${mode === 'edit' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200' : ''}`}>Edit</button>
          <button onClick={() => setMode('preview')} className={`px-2 py-1 rounded ${mode === 'preview' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200' : ''}`}>Preview</button>
        </div>
      </div>
      {mode === 'edit' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-[160px] bg-white dark:bg-card px-3 py-2 outline-none"
          placeholder="Write in markdown..."
        />
      ) : (
        <div className="prose dark:prose-invert max-w-none p-3 bg-white dark:bg-card">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value || '*Nothing yet*'}</ReactMarkdown>
        </div>
      )}
    </div>
  );
};

export default MarkdownEditor;
