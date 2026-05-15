import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/projects', label: 'Projects' },
  { to: '/tasks', label: 'Tasks' },
  { to: '/profile', label: 'Profile' },
];

const Sidebar = () => (
  <aside className="bg-slate-900 text-slate-200 h-full w-64 p-6 flex flex-col gap-4 fixed top-0 left-0 z-20 border-r border-slate-800">
    <div className="mb-8 flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-900 font-bold">
        F
      </div>
      <h1 className="text-xl font-bold tracking-tight text-white">
        Flow<span className="text-emerald-400">board</span>
      </h1>
    </div>
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? 'bg-emerald-500/15 text-emerald-300 font-medium border-l-2 border-emerald-400 pl-[10px]'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
    <div className="mt-auto text-xs text-slate-500 border-t border-slate-800 pt-4">
      Flowboard · v1.0
    </div>
  </aside>
);

export default Sidebar;
