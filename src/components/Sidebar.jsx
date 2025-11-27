import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../utils/auth';
import { LayoutDashboard, Users2, Target, Clock9, BarChart3, LogOut, FileText } from 'lucide-react';

const Sidebar = ({ isOpen, onClose, currentPath }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/users', icon: Users2, label: 'Users' },
    { path: '/admin/campaigns', icon: Target, label: 'Campaigns' },
    { path: '/admin/pending-campaigns', icon: Clock9, label: 'Pending' },
    { path: '/admin/proposals', icon: FileText, label: 'Proposals' },
    { path: '/admin/reports', icon: BarChart3, label: 'Reports' },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black opacity-50 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950/95 transform transition duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col items-start justify-center h-20 px-6 border-b border-white/5 bg-white/5 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.4em] text-indigo-200">Connectify</p>
          <span className="mt-1 text-xl font-semibold text-white">Admin Control</span>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isActive = item.exact ? currentPath === item.path : currentPath.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`
                    group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition
                    ${isActive
                      ? 'bg-white/15 text-white shadow-lg shadow-indigo-900/30 border border-white/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'}
                  `}
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-base`}>
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span>{item.label}</span>
                    <span className="text-[11px] text-slate-400">{isActive ? 'Currently viewing' : 'Go to section'}</span>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;