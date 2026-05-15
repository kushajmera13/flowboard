import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.12),transparent_60%)] pointer-events-none" />
      <form
        onSubmit={handleSubmit}
        className="relative bg-slate-800/60 backdrop-blur border border-slate-700 p-8 rounded-2xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-1 text-white">Welcome back</h2>
        <p className="text-sm text-slate-400 mb-6">Sign in to your Flowboard workspace.</p>
        {error && (
          <div className="mb-4 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Email</label>
        <input
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 text-slate-900 font-semibold py-3 rounded-lg hover:bg-emerald-400 transition disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
        <div className="mt-5 text-center text-sm text-slate-400">
          New here?{' '}
          <a href="/signup" className="text-emerald-400 hover:text-emerald-300">
            Create an account
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;
