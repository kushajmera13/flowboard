import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.08),transparent_55%)]" />
      <div className="max-w-2xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Built for fast-moving teams
        </div>
        <h1 className="text-6xl font-extrabold text-white mb-5 tracking-tight">
          Flow<span className="text-emerald-400">board</span>
        </h1>
        <p className="text-lg text-slate-300 mb-10 leading-relaxed">
          Plan projects, ship tasks, and keep your team in sync — a single workspace for everything your team is building.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            to="/login"
            className="bg-emerald-500 text-slate-900 font-semibold px-7 py-3 rounded-xl shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="bg-white/5 backdrop-blur text-white px-7 py-3 rounded-xl border border-white/15 hover:bg-white/10 transition"
          >
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
