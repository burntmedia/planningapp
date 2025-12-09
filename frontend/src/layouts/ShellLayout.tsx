import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ShellLayout = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-surface">
      <header className="border-b border-gray-200/70 dark:border-gray-800 backdrop-blur bg-white/60 dark:bg-card/40 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold tracking-tight">Team Planning</Link>
          <div className="flex items-center gap-4 text-sm">
            <div className="hidden sm:block">{user?.name} · {user?.role}</div>
            <button onClick={logout} className="px-3 py-1 rounded-md border border-gray-200 dark:border-gray-700">Logout</button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default ShellLayout;
