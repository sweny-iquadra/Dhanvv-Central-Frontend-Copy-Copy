import { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { Syringe, Search, User, MapPin, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';
import { orders as initialOrders, patients, staff } from '../data/labData';
import { OrderStatus } from '../constants/orderStatus';

const SampleCollection = () => {
    const { user } = useAuth();
    const { selectedLab } = useLabSelection();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const isAdmin = user?.isAdmin;

    // Collection-relevant statuses
    const collectionStatuses = [
        OrderStatus.RECEIVED,
        OrderStatus.ASSIGNED,
        OrderStatus.IN_PROGRESS,
        OrderStatus.TESTING,
        OrderStatus.READY,
        OrderStatus.COMPLETED
    ];

    const filteredCollections = useMemo(() => {
        let filtered = initialOrders;

        if (selectedLab) {
            filtered = filtered.filter(order => order.labId === selectedLab.id);
        }

        if (!isAdmin && user?.labPermissions) {
            const accessibleLabIds = Object.keys(user.labPermissions).map(Number);
            filtered = filtered.filter(order => accessibleLabIds.includes(order.labId));
        }

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(order => order.status === statusFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(order =>
                order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                getPatientName(order.patientId).toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.collectionAddress?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    }, [selectedLab, statusFilter, searchTerm, user, isAdmin]);

    const getPatientName = (patientId) => {
        const patient = patients.find(p => p.id === patientId);
        return patient ? patient.name : 'Unknown Patient';
    };

    const getPhlebotomistName = (phlebotomistId) => {
        if (!phlebotomistId) return 'Not Assigned';
        const phlebotomist = staff.find(s => s.id === phlebotomistId);
        return phlebotomist ? phlebotomist.name : 'Unknown';
    };

    const getCollectionStatus = (order) => {
        if (order.collectionCompleted) {
            return { label: 'Completed', color: 'bg-green-100 text-green-800', icon: CheckCircle };
        } else if (order.collectionStarted) {
            return { label: 'In Progress', color: 'bg-blue-100 text-blue-800', icon: Clock };
        } else if (order.phlebotomistId) {
            return { label: 'Assigned', color: 'bg-yellow-100 text-yellow-800', icon: User };
        } else {
            return { label: 'Pending', color: 'bg-gray-100 text-gray-800', icon: XCircle };
        }
    };

    const stats = {
        total: filteredCollections.length,
        pending: filteredCollections.filter(o => !o.phlebotomistId).length,
        inProgress: filteredCollections.filter(o => o.collectionStarted && !o.collectionCompleted).length,
        completed: filteredCollections.filter(o => o.collectionCompleted).length
    };

    if (!selectedLab) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <Syringe className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Sample Collection</h1>
                        <p className="text-gray-600">Manage sample collection activities</p>
                    </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8 text-center">
                    <Syringe className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Laboratory Selected</h3>
                    <p className="text-gray-600">Please select a laboratory from the Dashboard</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                    <Syringe className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Sample Collection</h1>
                    <p className="text-gray-600">{selectedLab.name}</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-1">Total Collections</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-1">Pending</p>
                    <p className="text-3xl font-bold text-gray-600">{stats.pending}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-1">In Progress</p>
                    <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-1">Completed</p>
                    <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by Order ID, Patient, or Address..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-modern pl-10"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="input-modern"
                    >
                        <option value="ALL">All Status</option>
                        {collectionStatuses.map(status => (
                            <option key={status} value={status}>{status.replace('_', ' ')}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Collections Table */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Patient</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Collection Address</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Phlebotomist</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Order Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Collection Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Order Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredCollections.map(collection => {
                                const collectionStatus = getCollectionStatus(collection);
                                const StatusIcon = collectionStatus.icon;

                                return (
                                    <tr
                                        key={collection.id}
                                        className="hover:bg-violet-50/50 transition-all duration-200"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Syringe className="w-4 h-4 text-violet-600" />
                                                <span className="font-semibold text-gray-900">{collection.id}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-violet-600" />
                                                <span className="text-gray-900">{getPatientName(collection.patientId)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-start gap-2 max-w-xs">
                                                <MapPin className="w-4 h-4 text-violet-600 mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-gray-700">{collection.collectionAddress || 'Not specified'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-gray-900">{getPhlebotomistName(collection.phlebotomistId)}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                                <Calendar className="w-4 h-4 text-violet-600" />
                                                <span>{collection.orderDate}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${collectionStatus.color} flex items-center gap-1`}>
                                                    <StatusIcon className="w-3 h-3" />
                                                    {collectionStatus.label}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-800">
                                                {collection.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredCollections.length === 0 && (
                    <div className="text-center py-12">
                        <Syringe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No sample collections found</p>
                        <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filter criteria</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SampleCollection;
