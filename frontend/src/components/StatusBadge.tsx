const map: Record<string, string> = {
  PLANNING: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200',
  IN_PROGRESS: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200',
  BLOCKED: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200',
  COMPLETED: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200',
  TODO: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200',
  DONE: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200'
};

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${map[status] || 'bg-gray-200 text-gray-700'}`}>
    {status.replace('_', ' ')}
  </span>
);

export default StatusBadge;
