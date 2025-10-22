import { useState, useMemo, useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import {
    FlaskConical, TrendingUp, Activity, FileText, Users, DollarSign,
    TestTube, ArrowRight, Clock, AlertCircle, MapPin, Phone,
    BarChart3, Zap
} from 'lucide-react';
import { initialLaboratories, orders, payments, staff, labTests, reports } from '../data/labData';
import { OrderStatus } from '../constants/orderStatus';

const Dashboard = () => {
    const { user } = useAuth();
    const { selectLab } = useLabSelection();
    const navigate = useNavigate();
    const [selectedCard, setSelectedCard] = useState(null);

    const isAdmin = user?.isAdmin;

    const accessibleLabs = useMemo(() => {
        if (isAdmin) return initialLaboratories;
        if (user?.labPermissions) {
            const labIds = Object.keys(user.labPermissions).map(Number);
            return initialLaboratories.filter(lab => labIds.includes(lab.id));
        }
        return [];
    }, [user, isAdmin]);

    const handleSelectLab = useCallback((lab) => {
        setSelectedCard(lab.id);
        setTimeout(() => {
            selectLab(lab);
            navigate('/orders');
        }, 300);
    }, [selectLab, navigate]);

    const stats = useMemo(() => {
        const totalLabs = accessibleLabs.length;
        const totalOrders = orders.filter(o =>
            accessibleLabs.some(lab => lab.id === o.labId)
        ).length;
        const pendingOrders = orders.filter(o =>
            (o.status === OrderStatus.RECEIVED || o.status === OrderStatus.SAMPLE_COLLECTED) &&
            accessibleLabs.some(lab => lab.id === o.labId)
        ).length;
        const completedOrders = orders.filter(o =>
            o.status === OrderStatus.COMPLETED &&
            accessibleLabs.some(lab => lab.id === o.labId)
        ).length;
        const totalRevenue = payments.filter(p =>
            accessibleLabs.some(lab => lab.id === p.labId)
        ).reduce((sum, p) => sum + p.amount, 0);
        const totalStaff = staff.filter(s =>
            accessibleLabs.some(lab => lab.id === s.labId)
        ).length;
        const totalTests = labTests.length;
        const pendingReports = reports.filter(r =>
            r.status === 'Pending' &&
            accessibleLabs.some(lab => lab.id === r.labId)
        ).length;

        return {
            totalLabs,
            totalOrders,
            pendingOrders,
            completedOrders,
            totalRevenue,
            totalStaff,
            totalTests,
            pendingReports
        };
    }, [accessibleLabs]);

    const recentLabs = useMemo(() => {
        const sortedLabs = [...accessibleLabs].sort((a, b) => b.id - a.id);
        return sortedLabs.slice(0, 10);
    }, [accessibleLabs]);

    return (
        <div className="space-y-5">
            <div className="bg-white rounded-lg border border-gray-200 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <h1 className="text-base font-bold text-gray-900">Laboratory Overview</h1>
                        <span className="px-2 py-0.5 bg-violet-100 text-violet-700 text-xs font-semibold rounded">{user?.name}</span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="text-xs text-gray-600">
                        <span className="font-medium">{stats.totalLabs}</span> {stats.totalLabs === 1 ? 'Laboratory' : 'Laboratories'}
                    </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">System Active</span>
                </div>
            </div>

            {(stats.pendingOrders > 0 || stats.pendingReports > 0) && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-3">
                    <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <div className="flex-1">
                            <p className="text-sm font-semibold text-amber-900">Action Required</p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-amber-700">
                                {stats.pendingOrders > 0 && (
                                    <span><strong>{stats.pendingOrders}</strong> pending orders</span>
                                )}
                                {stats.pendingReports > 0 && (
                                    <span><strong>{stats.pendingReports}</strong> pending reports</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                    onClick={() => navigate('/laboratories-list')}
                    className="p-4 rounded-xl border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-all group cursor-pointer text-left bg-white"
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="p-2 bg-violet-100 rounded-lg group-hover:bg-violet-600 transition-all">
                            <FlaskConical className="w-5 h-5 text-violet-600 group-hover:text-white transition-all" />
                        </div>
                        <ArrowRight className="w-4 h-4 text-violet-600 group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-2xl font-bold text-gray-900">{stats.totalLabs}</p>
                        <p className="text-xs font-medium text-gray-600">Laboratories</p>
                    </div>
                </button>

                <div className="p-4 rounded-xl border border-gray-200 bg-white">
                    <div className="flex items-center justify-between mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <TrendingUp className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                        <p className="text-xs font-medium text-gray-600">Total Orders</p>
                        <div className="flex items-center gap-2 text-xs">
                            <span className="text-amber-600 font-semibold">{stats.pendingOrders} Pending</span>
                            <span className="text-gray-400">•</span>
                            <span className="text-green-600 font-semibold">{stats.completedOrders} Completed</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-gray-200 bg-white">
                    <div className="flex items-center justify-between mb-2">
                        <div className="p-2 bg-violet-100 rounded-lg">
                            <DollarSign className="w-5 h-5 text-violet-600" />
                        </div>
                        <Activity className="w-4 h-4 text-violet-600" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
                        <p className="text-xs font-medium text-gray-600">Total Revenue</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-violet-600" />
                        Quick Actions
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => navigate('/orders')} className="p-3 bg-violet-50 hover:bg-violet-100 rounded-lg text-left transition-all group">
                            <FileText className="w-4 h-4 text-violet-600 mb-1" />
                            <p className="text-xs font-semibold text-violet-700">View Orders</p>
                        </button>
                        <button onClick={() => navigate('/lab-tests')} className="p-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition-all group">
                            <TestTube className="w-4 h-4 text-blue-600 mb-1" />
                            <p className="text-xs font-semibold text-blue-700">Lab Tests</p>
                        </button>
                        <button onClick={() => navigate('/reports')} className="p-3 bg-green-50 hover:bg-green-100 rounded-lg text-left transition-all group">
                            <BarChart3 className="w-4 h-4 text-green-600 mb-1" />
                            <p className="text-xs font-semibold text-green-700">Reports</p>
                        </button>
                        <button onClick={() => navigate('/staff')} className="p-3 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-left transition-all group">
                            <Users className="w-4 h-4 text-indigo-600 mb-1" />
                            <p className="text-xs font-semibold text-indigo-700">Staff</p>
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-3">System Statistics</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                            <p className="text-gray-600">Total Staff</p>
                            <p className="text-xl font-bold text-gray-900">{stats.totalStaff}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Lab Tests</p>
                            <p className="text-xl font-bold text-gray-900">{stats.totalTests}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Pending Reports</p>
                            <p className="text-xl font-bold text-amber-600">{stats.pendingReports}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Completion Rate</p>
                            <p className="text-xl font-bold text-green-600">
                                {stats.totalOrders > 0 ? Math.round((stats.completedOrders / stats.totalOrders) * 100) : 0}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-gray-900 flex items-center gap-2">
                        <FlaskConical className="w-5 h-5 text-violet-600" />
                        Recent Laboratories
                        <span className="text-sm font-normal text-gray-500">(showing 10 most recent)</span>
                    </h2>
                </div>

                <div className="space-y-3">
                    {recentLabs.map(lab => (
                        <LabCard
                            key={lab.id}
                            lab={lab}
                            isSelected={selectedCard === lab.id}
                            onSelect={handleSelectLab}
                        />
                    ))}
                </div>

                {recentLabs.length === 0 && (
                    <div className="text-center py-12">
                        <FlaskConical className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No laboratories found</p>
                    </div>
                )}

                {accessibleLabs.length > 10 && (
                    <div className="mt-5 pt-4 border-t border-gray-200 text-center">
                        <button
                            onClick={() => navigate('/laboratories-list')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-all font-medium text-sm"
                        >
                            <span>View All Laboratories</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const LabCard = memo(({ lab, isSelected, onSelect }) => {
    return (
        <div
            onClick={() => onSelect(lab)}
            className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer group ${isSelected
                ? 'border-violet-500 bg-violet-50 shadow-md'
                : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                }`}
        >
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`p-2 rounded-lg transition-all ${isSelected
                        ? 'bg-violet-600'
                        : 'bg-violet-100 group-hover:bg-violet-200'
                        }`}>
                        <FlaskConical className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-violet-700'}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-base font-semibold text-gray-900 truncate">{lab.name}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${lab.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                }`}>
                                {lab.status}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600">
                            <div className="flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0" />
                                <span className="truncate">{lab.address}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
                                <span>{lab.phone}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-gray-400" />
                                <span>{lab.operatingHours}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <button className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-all text-sm font-medium whitespace-nowrap">
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
});

export default Dashboard;
