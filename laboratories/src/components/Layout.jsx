import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import {
  LogOut, FlaskConical, LayoutDashboard, Building2, FileText,
  TestTube, FileCheck, Syringe, DollarSign, Users, Shield, MessageSquare, ChevronRight
} from 'lucide-react';
import { useMemo } from 'react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { selectedLab, clearSelection } = useLabSelection();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    clearSelection();
    logout();
    navigate('/login');
  };

  const handleOverviewClick = () => {
    clearSelection();
    navigate('/');
  };

  const isAdmin = user?.isAdmin;

  const allModules = [
    { id: 'orders', path: '/orders', label: 'Orders', icon: FileText, module: 'orders' },
    { id: 'lab-tests', path: '/lab-tests', label: 'Lab Tests', icon: TestTube, module: 'labTests' },
    { id: 'reports', path: '/reports', label: 'Reports', icon: FileCheck, module: 'reports' },
    { id: 'sample-collection', path: '/sample-collection', label: 'Sample Collection', icon: Syringe, module: 'sampleCollection' },
    { id: 'payments', path: '/payments', label: 'Payments', icon: DollarSign, module: 'payments' },
    { id: 'staff', path: '/staff', label: 'Staff', icon: Users, module: 'staff' }
  ];

  const labMenuItems = useMemo(() => {
    if (!selectedLab || !user) return [];

    if (isAdmin) {
      return allModules;
    }

    if (user.labPermissions && user.labPermissions[selectedLab.id]) {
      const labPerms = user.labPermissions[selectedLab.id];
      return allModules.filter(module => labPerms[module.module]?.view === true);
    }

    return [];
  }, [selectedLab, user, isAdmin]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50/40">
      <aside className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white w-72 fixed inset-y-0 left-0 shadow-2xl border-r border-slate-700/50">
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <FlaskConical className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Laboratories</h1>
              <p className="text-xs text-slate-400">Lab Management</p>
            </div>
          </div>
          <div className="bg-violet-600/20 backdrop-blur-sm rounded-xl p-3 border border-violet-500/30">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-xs text-violet-300 mt-0.5">{user?.role}</p>
          </div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          <button
            onClick={handleOverviewClick}
            className={`w-full group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/'
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
                : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <div className={`p-2 rounded-lg transition-all ${location.pathname === '/'
                ? 'bg-gradient-to-br from-violet-600 to-purple-600'
                : 'bg-slate-700/50 group-hover:bg-slate-700'
              }`}>
              <LayoutDashboard className={`w-5 h-5 ${location.pathname === '/' ? 'text-white' : ''}`} />
            </div>
            <span className="font-semibold">Overview</span>
          </button>

          <Link
            to="/laboratories-list"
            className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/laboratories-list'
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
                : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <div className={`p-2 rounded-lg transition-all ${location.pathname === '/laboratories-list'
                ? 'bg-gradient-to-br from-violet-600 to-purple-600'
                : 'bg-slate-700/50 group-hover:bg-slate-700'
              }`}>
              <Building2 className={`w-5 h-5 ${location.pathname === '/laboratories-list' ? 'text-white' : ''}`} />
            </div>
            <span className="font-semibold">Laboratories</span>
          </Link>

          {isAdmin && (
            <>
              <Link
                to="/user-management"
                className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/user-management'
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
              >
                <div className={`p-2 rounded-lg transition-all ${location.pathname === '/user-management'
                    ? 'bg-gradient-to-br from-violet-600 to-purple-600'
                    : 'bg-slate-700/50 group-hover:bg-slate-700'
                  }`}>
                  <Shield className={`w-5 h-5 ${location.pathname === '/user-management' ? 'text-white' : ''}`} />
                </div>
                <span className="font-semibold">User Management</span>
              </Link>

              <Link
                to="/communications"
                className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/communications'
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
              >
                <div className={`p-2 rounded-lg transition-all ${location.pathname === '/communications'
                    ? 'bg-gradient-to-br from-violet-600 to-purple-600'
                    : 'bg-slate-700/50 group-hover:bg-slate-700'
                  }`}>
                  <MessageSquare className={`w-5 h-5 ${location.pathname === '/communications' ? 'text-white' : ''}`} />
                </div>
                <span className="font-semibold">Communications</span>
              </Link>
            </>
          )}

          {selectedLab && labMenuItems.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="flex items-center space-x-2 px-4 py-2">
                <FlaskConical className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-bold text-violet-400 uppercase tracking-wider truncate">
                  {selectedLab.name}
                </span>
              </div>

              {labMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`group flex items-center space-x-3 px-4 py-2.5 pl-8 rounded-xl transition-all duration-200 ${isActive
                        ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                  >
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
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
            <div>
              {selectedLab && (
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-violet-600" />
                  <span className="text-sm font-semibold text-gray-900">{selectedLab.name}</span>
                  <button
                    onClick={handleOverviewClick}
                    className="ml-2 text-xs text-violet-600 hover:text-violet-700 font-medium"
                  >
                    Change Lab
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="text-lg font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">{user?.name}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 overflow-y-auto" style={{ height: 'calc(100vh - 80px)' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
