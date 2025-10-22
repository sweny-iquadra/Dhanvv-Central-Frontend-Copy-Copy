import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { activityLogsData, actionTypes, sectionTypes } from '../data/activityLogsData';
import { Search, Download, Shield, Filter, Calendar } from 'lucide-react';

const ActivityLogs = () => {
  const { user, hasAccess } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState('All');
  const [filterSection, setFilterSection] = useState('All');
  const [filterUser, setFilterUser] = useState('All');

  const uniqueUsers = ['All', ...new Set(activityLogsData.map(log => log.user))];

  const handleExport = () => {
    const csvContent = [
      ['Timestamp', 'User', 'Role', 'Action', 'Section', 'Details', 'IP Address'].join(','),
      ...filteredLogs.map(log => [
        log.timestamp,
        log.user,
        log.role,
        log.action,
        log.section,
        `"${log.details}"`,
        log.ipAddress
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity_logs_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const filteredLogs = activityLogsData.filter(log => {
    const matchesSearch = 
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.section.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = filterAction === 'All' || log.action === filterAction;
    const matchesSection = filterSection === 'All' || log.section === filterSection;
    const matchesUser = filterUser === 'All' || log.user === filterUser;
    
    return matchesSearch && matchesAction && matchesSection && matchesUser;
  });

  if (!hasAccess('logs')) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center card-modern p-8">
          <Shield className="w-16 h-16 text-violet-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent mb-2">Access Denied</h2>
          <p className="text-gray-700">You don't have permission to access Activity Logs.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">Activity Logs</h1>
          <p className="text-gray-600 mt-1">Monitor and audit system activities</p>
        </div>
        <button
          onClick={handleExport}
          className="btn-primary flex items-center space-x-2"
        >
          <Download className="w-5 h-5" />
          <span>Export Logs</span>
        </button>
      </div>

      <div className="card-modern">
        <div className="p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm w-full"
              />
            </div>
            <select
              value={filterUser}
              onChange={(e) => setFilterUser(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              {uniqueUsers.map(user => (
                <option key={user} value={user}>{user === 'All' ? 'All Users' : user}</option>
              ))}
            </select>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Actions</option>
              {actionTypes.map(action => (
                <option key={action} value={action}>{action}</option>
              ))}
            </select>
            <select
              value={filterSection}
              onChange={(e) => setFilterSection(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Sections</option>
              {sectionTypes.map(section => (
                <option key={section} value={section}>{section}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-violet-50 to-indigo-50 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Action</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Section</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Details</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-violet-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-violet-600" />
                      <span className="text-sm text-gray-800">{log.timestamp}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{log.user}</div>
                      <div className="text-xs text-gray-500">{log.role}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      log.action === 'Create' ? 'bg-emerald-100 text-emerald-800' :
                      log.action === 'Update' ? 'bg-violet-100 text-violet-800' :
                      log.action === 'Delete' ? 'bg-red-100 text-red-800' :
                      log.action === 'Login' ? 'bg-indigo-100 text-indigo-800' :
                      log.action === 'Logout' ? 'bg-gray-100 text-gray-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                      {log.section}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 max-w-md truncate">
                    {log.details}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                    {log.ipAddress}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No activity logs found</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-violet-50/30">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              Showing <span className="font-bold text-violet-700">{filteredLogs.length}</span> of <span className="font-bold text-violet-700">{activityLogsData.length}</span> logs
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>Live monitoring active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
