import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Topbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 fixed top-0 left-64 right-0 z-10">
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-slate-400">Workspace</span>
        <span className="font-semibold text-slate-800 truncate">Hi, {user?.name || 'there'}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-emerald-500 text-slate-900 font-semibold flex items-center justify-center text-sm">
          {initials}
        </div>
        <button
          onClick={handleLogout}
          className="text-sm bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          Sign out
        </button>
      </div>
    </header>
  );
};

export default Topbar;
