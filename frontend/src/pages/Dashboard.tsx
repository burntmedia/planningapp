import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import Timeline from '../components/Timeline';

interface Project {
  id: number;
  title: string;
  description: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETED';
  expectedStart?: string | null;
  expectedEnd?: string | null;
}

const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    api.get('/projects').then((res) => setProjects(res.data.projects));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="text-sm text-gray-500">Everything visible to your team.</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <Link key={project.id} to={`/projects/${project.id}`} className="card p-5 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">{project.title}</div>
              <StatusBadge status={project.status} />
            </div>
            <p className="text-sm text-gray-500 line-clamp-2 mt-2">{project.description}</p>
            <div className="mt-3">
              <Timeline start={project.expectedStart} end={project.expectedEnd} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
