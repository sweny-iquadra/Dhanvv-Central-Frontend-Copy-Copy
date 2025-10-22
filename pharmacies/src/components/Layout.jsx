import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { useToast } from '../contexts/ToastContext';
import { LogOut, Pill, LayoutDashboard, Package, FileText, Truck, CreditCard, MessageSquare, X, Building2, Users, Shield, ChevronRight, DollarSign, Bell, CheckCircle, AlertCircle, Activity } from 'lucide-react';
import { useMemo, useState } from 'react';
// All data now comes from backend API
const recentActivities = [];
import { UserRole, hasUserManagementAccess } from '../constants/userRoles';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { selectedPharmacy, clearSelection } = usePharmacySelection();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    clearSelection();
    logout();
    navigate('/login');
  };

  const handleOverviewClick = () => {
    clearSelection();
    navigate('/');
  };


  // Check if user is admin (superadmin or has userManagement permission)
  const isFullAdmin = hasUserManagementAccess(user);

  // All available modules
  const allModules = [
    { id: 'employees', path: '/employees', label: 'Employees', icon: Users, module: 'employees' },
    { id: 'inventory', path: '/inventory', label: 'Inventory', icon: Package, module: 'inventory' },
    { id: 'prescriptions', path: '/prescriptions', label: 'Prescriptions', icon: FileText, module: 'prescriptions' },
    { id: 'deliveries', path: '/deliveries', label: 'Deliveries', icon: Truck, module: 'deliveries' },
    { id: 'payments', path: '/payments', label: 'Payments', icon: CreditCard, module: 'payments' },
    { id: 'communications', path: '/communications', label: 'Communications', icon: MessageSquare, module: 'communications' }
  ];
  // Get menu items for selected pharmacy
  const pharmacyMenuItems = useMemo(() => {
    if (!selectedPharmacy || !user) return [];

    // All users with pharmacy access see all modules
    return allModules;
  }, [selectedPharmacy, user]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50/40">
      <aside className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white w-72 fixed inset-y-0 left-0 shadow-2xl border-r border-slate-700/50">
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Pill className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Pharmacies</h1>
              <p className="text-xs text-slate-400">Pharmacy Management</p>
            </div>
          </div>
          <div className="bg-violet-600/20 backdrop-blur-sm rounded-xl p-3 border border-violet-500/30">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-xs text-violet-300 mt-0.5">{user?.role}</p>
          </div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {/* Overview - Always visible */}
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

          {/* Global List Pages */}
          <Link
            to="/pharmacies-list"
            className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/pharmacies-list'
              ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <div className={`p-2 rounded-lg transition-all ${location.pathname === '/pharmacies-list'
              ? 'bg-gradient-to-br from-violet-600 to-purple-600'
              : 'bg-slate-700/50 group-hover:bg-slate-700'
              }`}>
              <Building2 className={`w-5 h-5 ${location.pathname === '/pharmacies-list' ? 'text-white' : ''}`} />
            </div>
            <span className="font-semibold">Pharmacies</span>
          </Link>

          <Link
            to="/orders-list"
            className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/orders-list'
              ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <div className={`p-2 rounded-lg transition-all ${location.pathname === '/orders-list'
              ? 'bg-gradient-to-br from-violet-600 to-purple-600'
              : 'bg-slate-700/50 group-hover:bg-slate-700'
              }`}>
              <FileText className={`w-5 h-5 ${location.pathname === '/orders-list' ? 'text-white' : ''}`} />
            </div>
            <span className="font-semibold">Orders</span>
          </Link>

          <Link
            to="/payments-list"
            className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${location.pathname === '/payments-list'
              ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/50'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <div className={`p-2 rounded-lg transition-all ${location.pathname === '/payments-list'
              ? 'bg-gradient-to-br from-violet-600 to-purple-600'
              : 'bg-slate-700/50 group-hover:bg-slate-700'
              }`}>
              <DollarSign className={`w-5 h-5 ${location.pathname === '/payments-list' ? 'text-white' : ''}`} />
            </div>
            <span className="font-semibold">Payments</span>
          </Link>

          {/* Selected Pharmacy Section */}
          {selectedPharmacy && pharmacyMenuItems.length > 0 && (
            <div className="pt-4 space-y-2">
              {/* Pharmacy Header */}
              <div className="flex items-center space-x-2 px-4 py-2">
                <Building2 className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-bold text-violet-400 uppercase tracking-wider truncate">
                  {selectedPharmacy.name}
                </span>
              </div>

              {/* Pharmacy Sub-menu Items */}
              {pharmacyMenuItems.map((item) => {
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

          {/* User Management - Only for admins */}
          {isFullAdmin && (
            <div className="pt-4 border-t border-slate-700/50 mt-4">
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
              {selectedPharmacy && (
                <div className="flex items-center space-x-3">
                  <div className="px-4 py-2 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-200">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-5 h-5 text-violet-600" />
                      <div>
                        <p className="text-xs text-gray-500">Selected Pharmacy</p>
                        <p className="text-sm font-bold text-gray-900">{selectedPharmacy.name}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      clearSelection();
                      navigate('/');
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors flex items-center space-x-2 text-gray-700"
                  >
                    <X className="w-4 h-4" />
                    <span className="text-sm font-medium">View All Pharmacies</span>
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Bell className="w-5 h-5 text-gray-600" />
                  {recentActivities.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setShowNotifications(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-40">
                      <div className="p-4 border-b border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900">Recent Activities</h3>
                        <p className="text-xs text-gray-500 mt-1">Stay updated with latest changes</p>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {recentActivities.slice(0, 5).map((activity) => {
                          const IconComponent = activity.icon === 'FileText' ? FileText :
                            activity.icon === 'CheckCircle' ? CheckCircle :
                              activity.icon === 'AlertCircle' ? AlertCircle :
                                activity.icon === 'DollarSign' ? DollarSign :
                                  activity.icon === 'Users' ? Users :
                                    activity.icon === 'Truck' ? Truck :
                                      activity.icon === 'Package' ? Package :
                                        activity.icon === 'MessageSquare' ? MessageSquare :
                                          Activity;

                          return (
                            <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">
                              <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-lg ${activity.iconBg} flex-shrink-0`}>
                                  <IconComponent className={`w-4 h-4 ${activity.iconColor}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-gray-700">{activity.message}</p>
                                  <p className="text-xs text-gray-400 mt-1">{activity.relativeTime}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="p-3 border-t border-gray-200">
                        <button
                          onClick={() => {
                            setShowNotifications(false);
                            navigate('/activity-logs');
                          }}
                          className="w-full px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50 rounded-lg transition-colors"
                        >
                          View All Activities →
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* User Info */}
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <button
                  onClick={() => navigate('/profile')}
                  className="text-lg font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                >
                  {user?.name}
                </button>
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
