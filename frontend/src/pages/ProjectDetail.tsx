import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { api } from '../api/client';
import StatusBadge from '../components/StatusBadge';
import Timeline from '../components/Timeline';
import MarkdownEditor from '../components/MarkdownEditor';
import TasksList, { Task } from '../components/TasksList';
import CommentThread from '../components/CommentThread';

interface ProjectNote {
  id: number;
  content: string;
  author: { name: string };
  createdAt: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  goals: string[];
  status: 'PLANNING' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETED';
  expectedStart?: string | null;
  expectedEnd?: string | null;
}

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState<ProjectNote[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    if (!id) return;
    api.get(`/projects/${id}`).then((res) => setProject(res.data.project));
    api.get(`/projects/${id}/tasks`).then((res) => setTasks(res.data.tasks));
    api.get(`/projects/${id}/notes`).then((res) => setNotes(res.data.notes));
  }, [id]);

  const addNote = async () => {
    if (!newNote.trim() || !id) return;
    const res = await api.post(`/projects/${id}/notes`, { content: newNote });
    setNotes([res.data.note, ...notes]);
    setNewNote('');
  };

  return (
    <div className="space-y-6">
      {project && (
        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">{project.title}</h1>
              <Timeline start={project.expectedStart} end={project.expectedEnd} />
            </div>
            <StatusBadge status={project.status} />
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.description}</ReactMarkdown>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-2">Goals</h2>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
              {project.goals?.map((goal, idx) => <li key={idx}>{goal}</li>)}
            </ul>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Tasks</h2>
              <div className="text-xs text-gray-500">Kanban / Calendar view hooks go here.</div>
            </div>
            <TasksList tasks={tasks} />
          </div>

          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Notes</h2>
              <button onClick={addNote} className="px-3 py-1 rounded-md bg-indigo-600 text-white">Save note</button>
            </div>
            <MarkdownEditor value={newNote} onChange={setNewNote} />
            <div className="space-y-2">
              {notes.map((note) => (
                <div key={note.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">{note.author.name} · {new Date(note.createdAt).toLocaleString()}</div>
                  <div className="prose dark:prose-invert max-w-none text-sm">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content}</ReactMarkdown>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold">Task comments</h2>
              <span className="text-xs text-gray-500">Per-task modal placeholder</span>
            </div>
            <CommentThread comments={comments} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
