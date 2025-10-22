import { useAuth } from '../contexts/AuthContext';
import { patients, hospitals, doctors, laboratories } from '../data/dummyData';
import { pharmacies } from '../data/pharmaciesData';
import { activityLogsData } from '../data/activityLogsData';
import { usersData } from '../data/usersData';
import { Users, Building2, Stethoscope, Pill, FlaskConical, Activity, Shield, TrendingUp, Clock } from 'lucide-react';

const SystemDashboard = () => {
  const { user, hasAccess } = useAuth();

  const stats = [
    {
      label: 'Total Patients',
      value: patients.length,
      icon: Users,
      color: 'from-violet-600 to-purple-600',
      bgColor: 'bg-violet-50',
      iconColor: 'text-violet-600'
    },
    {
      label: 'Total Hospitals',
      value: hospitals.length,
      icon: Building2,
      color: 'from-indigo-600 to-violet-600',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600'
    },
    {
      label: 'Total Doctors',
      value: doctors.length,
      icon: Stethoscope,
      color: 'from-purple-600 to-pink-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      label: 'Total Pharmacies',
      value: pharmacies.length,
      icon: Pill,
      color: 'from-pink-600 to-rose-600',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600'
    },
    {
      label: 'Total Laboratories',
      value: laboratories.length,
      icon: FlaskConical,
      color: 'from-blue-600 to-indigo-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Total Users',
      value: usersData.length,
      icon: Shield,
      color: 'from-violet-600 to-indigo-600',
      bgColor: 'bg-violet-50',
      iconColor: 'text-violet-600'
    }
  ];

  const activeUsers = usersData.filter(u => u.status === 'Active').length;
  const recentActivities = activityLogsData.slice(0, 10);

  if (!hasAccess('dashboard')) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center card-modern p-8">
          <Shield className="w-16 h-16 text-violet-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent mb-2">Access Denied</h2>
          <p className="text-gray-700">You don't have permission to access System Dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">System Overview</h1>
        <p className="text-gray-600 mt-1">Comprehensive view of your healthcare administration system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card-modern group hover:shadow-xl transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{stat.label}</p>
                  <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mt-2`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-8 h-8 ${stat.iconColor}`} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-modern">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-violet-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-violet-600" />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent">
                System Health
              </h2>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-gray-800">System Status</span>
              </div>
              <span className="text-emerald-700 font-bold">Operational</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-violet-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-violet-600" />
                <span className="font-semibold text-gray-800">Active Users</span>
              </div>
              <span className="text-violet-700 font-bold">{activeUsers} / {usersData.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <Activity className="w-5 h-5 text-indigo-600" />
                <span className="font-semibold text-gray-800">Total Activity Logs</span>
              </div>
              <span className="text-indigo-700 font-bold">{activityLogsData.length}</span>
            </div>
          </div>
        </div>

        <div className="card-modern">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Clock className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-700 to-violet-600 bg-clip-text text-transparent">
                Recent Activity
              </h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-violet-50/50 rounded-xl transition-colors">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-violet-500 rounded-full"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{activity.user}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{activity.details}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${activity.action === 'Create' ? 'bg-emerald-100 text-emerald-700' :
                    activity.action === 'Update' ? 'bg-violet-100 text-violet-700' :
                      activity.action === 'Delete' ? 'bg-red-100 text-red-700' :
                        'bg-indigo-100 text-indigo-700'
                    }`}>
                    {activity.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemDashboard;
