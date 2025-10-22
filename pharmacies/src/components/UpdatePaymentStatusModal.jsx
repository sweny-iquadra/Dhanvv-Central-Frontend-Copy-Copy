import { useState } from 'react';
import { X, DollarSign } from 'lucide-react';
import { PaymentStatus, getPaymentStatusColor } from '../constants/paymentStatus';

const UpdatePaymentStatusModal = ({ payment, onClose, onUpdate }) => {
    const [selectedStatus, setSelectedStatus] = useState(payment?.status || PaymentStatus.PENDING);

    if (!payment) return null;

    const availableStatuses = [
        PaymentStatus.PENDING,
        PaymentStatus.PROCESSING,
        PaymentStatus.PAID,
        PaymentStatus.FAILED,
        PaymentStatus.REFUNDED
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(payment.id, selectedStatus);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-t-xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg">
                                <DollarSign className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Update Payment Status</h2>
                                <p className="text-green-100 text-sm mt-1">Payment #{payment.id} - {payment.patientName}</p>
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
                            Payment Amount
                        </label>
                        <div className="px-4 py-3 bg-gray-50 rounded-lg">
                            <p className="text-xl font-bold text-green-600">${payment.amount.toFixed(2)}</p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Current Status
                        </label>
                        <div className={`px-4 py-3 rounded-lg ${getPaymentStatusColor(payment.status)}`}>
                            <p className="text-sm font-medium">{payment.status}</p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            New Status *
                        </label>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            required
                        >
                            {availableStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-sm text-green-800">
                            <strong>Note:</strong> Updating the payment status will immediately reflect in the financial records and may trigger notifications to the patient.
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
                            className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                        >
                            Update Status
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdatePaymentStatusModal;
