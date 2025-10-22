import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    Activity, Search, Filter, FileText, CheckCircle, AlertCircle, DollarSign,
    Users, Truck, Package, MessageSquare, ChevronLeft, ChevronRight, Calendar
} from 'lucide-react';
// All data now comes from backend API
const recentActivities = [];

const ITEMS_PER_PAGE = 20;

const ActivityLogs = () => {
    const { hasAccess } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);

    if (!hasAccess('pharmacy')) {
        return <Navigate to="/dashboard" replace />;
    }

    // Filter activities
    const filteredActivities = useMemo(() => {
        return recentActivities.filter(activity => {
            const matchesSearch = activity.message.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = filterType === 'All' || activity.type === filterType;
            return matchesSearch && matchesFilter;
        });
    }, [searchTerm, filterType]);

    // Pagination
    const totalPages = Math.ceil(filteredActivities.length / ITEMS_PER_PAGE);
    const paginatedActivities = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredActivities.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredActivities, currentPage]);

    const activityTypes = ['All', 'prescription', 'delivery', 'inventory', 'payment', 'user', 'communication'];

    const getIconComponent = (iconName) => {
        switch (iconName) {
            case 'FileText': return FileText;
            case 'CheckCircle': return CheckCircle;
            case 'AlertCircle': return AlertCircle;
            case 'DollarSign': return DollarSign;
            case 'Users': return Users;
            case 'Truck': return Truck;
            case 'Package': return Package;
            case 'MessageSquare': return MessageSquare;
            default: return Activity;
        }
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                            <Activity className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Activity Logs</h1>
                            <p className="text-indigo-100 mt-1">
                                {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'} recorded
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filter Bar */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search activities..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-gray-400" />
                        <select
                            value={filterType}
                            onChange={(e) => {
                                setFilterType(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent capitalize"
                        >
                            {activityTypes.map(type => (
                                <option key={type} value={type} className="capitalize">{type}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Activity List */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="divide-y divide-gray-200">
                    {paginatedActivities.map((activity) => {
                        const IconComponent = getIconComponent(activity.icon);

                        return (
                            <div key={activity.id} className="p-5 hover:bg-gray-50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-lg ${activity.iconBg} flex-shrink-0`}>
                                        <IconComponent className={`w-5 h-5 ${activity.iconColor}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <p className="text-base font-medium text-gray-900">{activity.message}</p>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-4 h-4" />
                                                        {activity.relativeTime}
                                                    </span>
                                                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium capitalize">
                                                        {activity.type}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Empty State */}
                {filteredActivities.length === 0 && (
                    <div className="text-center py-12">
                        <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No activities found</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredActivities.length)} of {filteredActivities.length} activities
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            <div className="flex items-center gap-1">
                                {[...Array(totalPages)].map((_, i) => {
                                    const pageNum = i + 1;
                                    if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)) {
                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => setCurrentPage(pageNum)}
                                                className={`px-3 py-1 rounded-lg text-sm font-medium ${currentPage === pageNum
                                                        ? 'bg-indigo-600 text-white'
                                                        : 'hover:bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                                        return <span key={pageNum} className="text-gray-400 px-1">...</span>;
                                    }
                                    return null;
                                })}
                            </div>

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ActivityLogs;
