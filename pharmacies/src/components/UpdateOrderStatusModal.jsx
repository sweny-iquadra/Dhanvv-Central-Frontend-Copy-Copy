import { useState } from 'react';
import { X, FileText } from 'lucide-react';
import { OrderStatus, getOrderStatusColor } from '../constants/orderStatus';

const UpdateOrderStatusModal = ({ order, onClose, onUpdate }) => {
    const [selectedStatus, setSelectedStatus] = useState(order?.status || OrderStatus.PENDING);

    if (!order) return null;

    const availableStatuses = [
        OrderStatus.PENDING,
        OrderStatus.PROCESSING,
        OrderStatus.READY,
        OrderStatus.FILLED,
        OrderStatus.COMPLETED,
        OrderStatus.CANCELLED
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(order.id, selectedStatus);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 rounded-t-xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Update Order Status</h2>
                                <p className="text-blue-100 text-sm mt-1">Order #{order.id} - {order.patientName}</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Current Status
                        </label>
                        <div className={`px-4 py-3 rounded-lg ${getOrderStatusColor(order.status)}`}>
                            <p className="text-sm font-medium">{order.status}</p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            New Status *
                        </label>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            {availableStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm text-blue-800">
                            <strong>Note:</strong> Updating the order status will immediately reflect in the system and may trigger notifications to the patient.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Update Status
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateOrderStatusModal;
