import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Member' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', form);
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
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
        <h2 className="text-2xl font-bold mb-1 text-white">Create your account</h2>
        <p className="text-sm text-slate-400 mb-6">Spin up a Flowboard workspace in seconds.</p>
        {error && (
          <div className="mb-4 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Full name</label>
        <input
          type="text"
          name="name"
          placeholder="Jane Doe"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Email</label>
        <input
          type="email"
          name="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Password</label>
        <input
          type="password"
          name="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <label className="block text-xs uppercase tracking-wide text-slate-400 mb-1">Role</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 focus:outline-none focus:border-emerald-500"
        >
          <option value="Admin">Admin</option>
          <option value="Member">Member</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 text-slate-900 font-semibold py-3 rounded-lg hover:bg-emerald-400 transition disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
        <div className="mt-5 text-center text-sm text-slate-400">
          Already onboard?{' '}
          <a href="/login" className="text-emerald-400 hover:text-emerald-300">
            Sign in
          </a>
        </div>
      </form>
    </div>
  );
};

export default Signup;
