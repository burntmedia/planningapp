import StatusBadge from './StatusBadge';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  dueDate?: string | null;
  assignedTo?: { name: string } | null;
}

interface Props {
  tasks: Task[];
}

const TasksList = ({ tasks }: Props) => (
  <div className="space-y-3">
    {tasks.map((task) => (
      <div key={task.id} className="card p-4">
        <div className="flex items-center justify-between">
          <div className="font-medium">{task.title}</div>
          <StatusBadge status={task.status} />
        </div>
        <p className="text-sm text-gray-500 mt-1">{task.description}</p>
        <div className="text-xs text-gray-500 mt-2 flex gap-3">
          {task.assignedTo && <span>Assignee: {task.assignedTo.name}</span>}
          {task.dueDate && <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>}
        </div>
      </div>
    ))}
  </div>
);

export default TasksList;
