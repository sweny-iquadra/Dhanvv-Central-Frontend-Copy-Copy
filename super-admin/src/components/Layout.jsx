import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Shield, LayoutDashboard, Users, Activity, Settings, MessageSquare, CreditCard } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { id: 1, path: '/', label: 'System Dashboard', icon: LayoutDashboard, permission: 'dashboard' },
    { id: 2, path: '/users', label: 'User Management', icon: Users, permission: 'users' },
    { id: 3, path: '/activity-logs', label: 'Activity Logs', icon: Activity, permission: 'logs' },
    { id: 4, path: '/settings', label: 'Settings', icon: Settings, permission: 'settings' },
    { id: 5, path: '/tickets', label: 'Support Tickets', icon: MessageSquare, permission: 'tickets' },
    { id: 6, path: '/payments', label: 'Payments', icon: CreditCard, permission: 'payments' }
  ];

  const { hasAccess } = useAuth();
  const allowedMenuItems = menuItems.filter(item => hasAccess(item.permission));

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50/40">
      <aside className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white w-72 fixed inset-y-0 left-0 shadow-2xl border-r border-slate-700/50">
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Super Admin</h1>
              <p className="text-xs text-slate-400">System Administration</p>
            </div>
          </div>
          <div className="bg-violet-600/20 backdrop-blur-sm rounded-xl p-3 border border-violet-500/30">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-xs text-violet-300 mt-0.5">{user?.role}</p>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {allowedMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50' 
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-gradient-to-br from-violet-600 to-purple-600' 
                    : 'bg-slate-700/50 group-hover:bg-slate-700'
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                </div>
                <span className="font-semibold">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-700/50 bg-slate-900/80 backdrop-blur-sm">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-red-600/20 hover:text-white w-full transition-all duration-200 group"
          >
            <div className="p-2 rounded-lg bg-slate-700/50 group-hover:bg-red-600/30 transition-all">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 ml-72">
        <header className="bg-white/95 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-20 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <div></div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="text-lg font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">{user?.name}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
