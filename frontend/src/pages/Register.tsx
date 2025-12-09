import { FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError('Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-surface">
      <form onSubmit={handleSubmit} className="card w-full max-w-md p-6 space-y-4">
        <div>
          <h1 className="text-xl font-semibold">Create account</h1>
          <p className="text-sm text-gray-500">Spin up your project workspace</p>
        </div>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <div className="space-y-2">
          <label className="text-sm font-medium">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border px-3 py-2 bg-white dark:bg-card border-gray-200 dark:border-gray-700" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-md border px-3 py-2 bg-white dark:bg-card border-gray-200 dark:border-gray-700" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full rounded-md border px-3 py-2 bg-white dark:bg-card border-gray-200 dark:border-gray-700" />
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white rounded-md py-2 font-semibold">Register</button>
        <p className="text-sm text-gray-500">
          Already have an account? <Link to="/login" className="text-indigo-600">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
