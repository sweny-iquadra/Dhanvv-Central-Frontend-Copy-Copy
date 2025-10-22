import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { DollarSign, Search, Calendar, CreditCard, CheckCircle, Clock, XCircle } from 'lucide-react';
import { payments as initialPayments, laboratories, orders } from '../data/labData';
import { PaymentStatus } from '../constants/paymentStatus';

const statusConfig = {
    [PaymentStatus.PENDING]: { icon: Clock, color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
    [PaymentStatus.PROCESSING]: { icon: Clock, color: 'bg-blue-100 text-blue-800', label: 'Processing' },
    [PaymentStatus.PAID]: { icon: CheckCircle, color: 'bg-green-100 text-green-800', label: 'Paid' },
    [PaymentStatus.FAILED]: { icon: XCircle, color: 'bg-red-100 text-red-800', label: 'Failed' },
    [PaymentStatus.REFUNDED]: { icon: XCircle, color: 'bg-gray-100 text-gray-800', label: 'Refunded' }
};

const Payments = () => {
    const { user } = useAuth();
    const { selectedLab } = useLabSelection();

    const [payments, setPayments] = useState(() => {
        const saved = localStorage.getItem('labPayments');
        return saved ? JSON.parse(saved) : initialPayments;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const isAdmin = user?.isAdmin;

    useEffect(() => {
        localStorage.setItem('labPayments', JSON.stringify(payments));
    }, [payments]);

    const filteredPayments = useMemo(() => {
        let filtered = payments;

        if (selectedLab) {
            filtered = filtered.filter(payment => payment.labId === selectedLab.id);
        }

        if (!isAdmin && user?.labPermissions) {
            const accessibleLabIds = Object.keys(user.labPermissions).map(Number);
            filtered = filtered.filter(payment => accessibleLabIds.includes(payment.labId));
        }

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(payment => payment.status === statusFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(payment =>
                payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                getOrderId(payment.orderId).toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate));
    }, [payments, selectedLab, statusFilter, searchTerm, user, isAdmin]);

    const getLabName = (labId) => {
        const lab = laboratories.find(l => l.id === labId);
        return lab?.name || 'Unknown Lab';
    };

    const getOrderId = (orderId) => {
        const order = orders.find(o => o.id === orderId);
        return order?.orderId || 'Unknown';
    };

    const totalRevenue = filteredPayments
        .filter(p => p.status === PaymentStatus.PAID)
        .reduce((sum, p) => sum + p.amount, 0);

    if (!selectedLab) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
                        <p className="text-gray-600">Manage laboratory payments</p>
                    </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8 text-center">
                    <DollarSign className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Laboratory Selected</h3>
                    <p className="text-gray-600">Please select a laboratory from the Dashboard</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
                        <p className="text-gray-600">{getLabName(selectedLab.id)}</p>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
                <p className="text-4xl font-bold">${totalRevenue.toLocaleString()}</p>
                <p className="text-violet-200 mt-1">From {filteredPayments.filter(p => p.status === PaymentStatus.PAID).length} completed payments</p>
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by Transaction ID or Order ID..."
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
                        <option value={PaymentStatus.PENDING}>Pending</option>
                        <option value={PaymentStatus.PAID}>Paid</option>
                        <option value={PaymentStatus.PROCESSING}>Processing</option>
                        <option value={PaymentStatus.FAILED}>Failed</option>
                        <option value={PaymentStatus.REFUNDED}>Refunded</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Transaction ID</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Method</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Laboratory</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredPayments.map(payment => {
                                const StatusIcon = statusConfig[payment.status].icon;

                                return (
                                    <tr
                                        key={payment.id}
                                        onClick={() => {
                                            setSelectedPayment(payment);
                                            setIsModalOpen(true);
                                        }}
                                        className="hover:bg-violet-50/50 transition-colors cursor-pointer"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-violet-100 rounded-lg">
                                                    <DollarSign className="w-5 h-5 text-violet-600" />
                                                </div>
                                                <div className="font-bold text-gray-900">{payment.transactionId}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{getOrderId(payment.orderId)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-xl font-bold text-violet-600">${payment.amount}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <CreditCard className="w-4 h-4 text-violet-600" />
                                                <span className="text-sm font-semibold text-gray-900">{payment.paymentMethod}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-violet-600" />
                                                <span className="text-sm text-gray-900">{new Date(payment.paymentDate).toLocaleDateString()}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-semibold text-gray-900">{getLabName(payment.labId)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig[payment.status].color}`}>
                                                <StatusIcon className="w-4 h-4" />
                                                {statusConfig[payment.status].label}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredPayments.length === 0 && (
                    <div className="text-center py-12">
                        <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No payments found</p>
                    </div>
                )}
            </div>

            {isModalOpen && selectedPayment && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">Payment Details</h2>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="bg-violet-50 rounded-xl p-4 border-2 border-violet-200">
                                <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                                <p className="text-4xl font-bold text-violet-600">${selectedPayment.amount}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
                                    <p className="font-bold text-gray-900">{selectedPayment.transactionId}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Status</p>
                                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusConfig[selectedPayment.status].color}`}>
                                        {statusConfig[selectedPayment.status].label}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Order ID</p>
                                    <p className="font-semibold">{getOrderId(selectedPayment.orderId)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Laboratory</p>
                                    <p className="font-semibold">{getLabName(selectedPayment.labId)}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                                    <p className="font-semibold">{selectedPayment.paymentMethod}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Payment Date</p>
                                    <p className="font-semibold">{new Date(selectedPayment.paymentDate).toLocaleString()}</p>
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

export default Payments;
