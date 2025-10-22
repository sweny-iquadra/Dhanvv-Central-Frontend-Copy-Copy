import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { FileText, Search, Filter, Eye, ArrowRight, Clock, User, TestTube } from 'lucide-react';
import { orders as initialOrders, laboratories, labTests, staff } from '../data/labData';
import { OrderStatus } from '../constants/orderStatus';

const statusConfig = {
    [OrderStatus.RECEIVED]: { color: 'bg-blue-100 text-blue-800', label: 'Received' },
    [OrderStatus.ASSIGNED]: { color: 'bg-yellow-100 text-yellow-800', label: 'Assigned' },
    [OrderStatus.IN_PROGRESS]: { color: 'bg-purple-100 text-purple-800', label: 'In Progress' },
    [OrderStatus.TESTING]: { color: 'bg-indigo-100 text-indigo-800', label: 'Testing' },
    [OrderStatus.READY]: { color: 'bg-green-100 text-green-800', label: 'Ready' },
    [OrderStatus.COMPLETED]: { color: 'bg-gray-100 text-gray-800', label: 'Completed' },
    [OrderStatus.CANCELLED]: { color: 'bg-red-100 text-red-800', label: 'Cancelled' }
};

const Orders = () => {
    const { user } = useAuth();
    const toast = useToast();
    const { selectedLab } = useLabSelection();

    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('labOrders');
        return saved ? JSON.parse(saved) : initialOrders;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const isAdmin = user?.isAdmin;

    useEffect(() => {
        localStorage.setItem('labOrders', JSON.stringify(orders));
    }, [orders]);

    const filteredOrders = useMemo(() => {
        let filtered = orders;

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
                order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.patientName.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    }, [orders, selectedLab, statusFilter, searchTerm, user, isAdmin]);

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const handleUpdateStatus = (orderId, newStatus) => {
        const order = orders.find(o => o.id === orderId);

        if (!canEditOrder(order)) {
            toast.error('Access denied. Insufficient permissions.');
            return;
        }

        const statusSequence = [
            OrderStatus.RECEIVED,
            OrderStatus.ASSIGNED,
            OrderStatus.IN_PROGRESS,
            OrderStatus.TESTING,
            OrderStatus.READY,
            OrderStatus.COMPLETED
        ];

        const currentIndex = statusSequence.indexOf(order.status);
        const newIndex = statusSequence.indexOf(newStatus);

        if (newIndex > currentIndex + 1) {
            toast.error('Cannot skip stages in the workflow');
            return;
        }

        setOrders(orders.map(o =>
            o.id === orderId ? { ...o, status: newStatus } : o
        ));
        toast.success('Order status updated successfully');
    };

    const handleAssignStaff = (orderId, staffId) => {
        const order = orders.find(o => o.id === orderId);

        if (!canEditOrder(order)) {
            toast.error('Access denied. Insufficient permissions.');
            return;
        }

        setOrders(orders.map(o =>
            o.id === orderId ? { ...o, assignedTo: staffId } : o
        ));
        toast.success('Staff assigned successfully');
    };

    const getLabName = (labId) => {
        const lab = laboratories.find(l => l.id === labId);
        return lab?.name || 'Unknown Lab';
    };

    const getTestName = (testId) => {
        const test = labTests.find(t => t.id === testId);
        return test?.name || 'Unknown Test';
    };

    const getStaffName = (staffId) => {
        const member = staff.find(s => s.id === staffId);
        return member?.name || 'Not Assigned';
    };

    const canEditOrder = (order) => {
        if (isAdmin) return true;
        if (!user?.labPermissions || !order) return false;
        const permissions = user.labPermissions[order.labId];
        return permissions?.orders?.update || false;
    };

    const getNextStatus = (currentStatus) => {
        const statusSequence = [
            OrderStatus.RECEIVED,
            OrderStatus.ASSIGNED,
            OrderStatus.IN_PROGRESS,
            OrderStatus.TESTING,
            OrderStatus.READY,
            OrderStatus.COMPLETED
        ];
        const currentIndex = statusSequence.indexOf(currentStatus);
        return currentIndex < statusSequence.length - 1 ? statusSequence[currentIndex + 1] : null;
    };

    if (!selectedLab) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <FileText className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
                        <p className="text-gray-600">Manage laboratory test orders</p>
                    </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8 text-center">
                    <FileText className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Laboratory Selected</h3>
                    <p className="text-gray-600">Please select a laboratory from the Dashboard to view orders</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <FileText className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
                        <p className="text-gray-600">{getLabName(selectedLab.id)}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by Order ID or Patient Name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-modern pl-10"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-gray-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="input-modern"
                        >
                            <option value="ALL">All Status</option>
                            <option value={OrderStatus.RECEIVED}>Received</option>
                            <option value={OrderStatus.ASSIGNED}>Assigned</option>
                            <option value={OrderStatus.IN_PROGRESS}>In Progress</option>
                            <option value={OrderStatus.TESTING}>Testing</option>
                            <option value={OrderStatus.READY}>Ready</option>
                            <option value={OrderStatus.COMPLETED}>Completed</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Order Info</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Patient</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Test</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Assigned To</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Priority</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredOrders.map(order => {
                                const nextStatus = getNextStatus(order.status);
                                const canEdit = canEditOrder(order);

                                return (
                                    <tr key={order.id} className="hover:bg-violet-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-violet-100 rounded-lg">
                                                    <FileText className="w-5 h-5 text-violet-600" />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-gray-900">{order.orderId}</div>
                                                    <div className="text-sm text-gray-500">{new Date(order.orderDate).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">{order.patientName}</div>
                                            <div className="text-sm text-gray-500">{order.patientAge} years</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <TestTube className="w-4 h-4 text-violet-600" />
                                                <span className="font-medium text-gray-900">{getTestName(order.testId)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-violet-600" />
                                                <span className="text-sm text-gray-900">{getStaffName(order.assignedTo)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
                                                order.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                                    'bg-blue-100 text-blue-800'
                                                }`}>
                                                {order.priority}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusConfig[order.status].color}`}>
                                                {statusConfig[order.status].label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleViewOrder(order)}
                                                    className="p-2 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded-lg transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                {canEdit && nextStatus && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(order.id, nextStatus)}
                                                        className="px-3 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors flex items-center gap-2 text-sm font-semibold"
                                                        title={`Move to ${statusConfig[nextStatus].label}`}
                                                    >
                                                        <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredOrders.length === 0 && (
                    <div className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No orders found</p>
                    </div>
                )}
            </div>

            {isModalOpen && selectedOrder && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Order ID</p>
                                    <p className="text-lg font-bold">{selectedOrder.orderId}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Status</p>
                                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusConfig[selectedOrder.status].color}`}>
                                        {statusConfig[selectedOrder.status].label}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Patient Name</p>
                                    <p className="font-semibold">{selectedOrder.patientName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Patient Age</p>
                                    <p className="font-semibold">{selectedOrder.patientAge} years</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 mb-1">Laboratory</p>
                                <p className="font-semibold">{getLabName(selectedOrder.labId)}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 mb-1">Test</p>
                                <p className="font-semibold">{getTestName(selectedOrder.testId)}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Order Date</p>
                                    <p className="font-semibold">{new Date(selectedOrder.orderDate).toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Priority</p>
                                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${selectedOrder.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
                                        selectedOrder.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}>
                                        {selectedOrder.priority}
                                    </span>
                                </div>
                            </div>

                            {canEditOrder(selectedOrder) && (
                                <div>
                                    <p className="text-sm text-gray-500 mb-2">Assign Staff</p>
                                    <select
                                        value={selectedOrder.assignedTo || ''}
                                        onChange={(e) => handleAssignStaff(selectedOrder.id, Number(e.target.value))}
                                        className="input-modern"
                                    >
                                        <option value="">Not Assigned</option>
                                        {staff
                                            .filter(s => s.labId === selectedOrder.labId)
                                            .map(s => (
                                                <option key={s.id} value={s.id}>
                                                    {s.name} - {s.role}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            )}

                            <div className="bg-violet-50 rounded-xl p-4 border-2 border-violet-200">
                                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    <TestTube className="w-5 h-5 text-violet-600" />
                                    Workflow Progress
                                </h4>
                                <div className="flex items-center gap-2 flex-wrap">
                                    {Object.values(OrderStatus).map((status, index) => (
                                        <div key={status} className="flex items-center">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedOrder.status === status
                                                ? 'bg-violet-600 text-white'
                                                : Object.values(OrderStatus).indexOf(selectedOrder.status) > index
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-gray-100 text-gray-500'
                                                }`}>
                                                {statusConfig[status].label}
                                            </span>
                                            {index < Object.values(OrderStatus).length - 1 && (
                                                <ArrowRight className="w-4 h-4 text-gray-400 mx-1" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-200">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="btn-secondary w-full"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
