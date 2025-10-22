import { X, User, Pill, Building2, Calendar, FileText, Clock, Phone, Mail } from 'lucide-react';
import { getOrderStatusColor } from '../constants/orderStatus';
// All data now comes from backend API
const medicineProviders = [];

const OrderDetailsModal = ({ order, onClose }) => {
    if (!order) return null;

    const pharmacy = medicineProviders.find(p => p.id === order.providerId);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 rounded-t-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Order Details</h2>
                            <p className="text-blue-100 mt-1">Order #{order.id}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Status</h3>
                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getOrderStatusColor(order.status)}`}>
                            {order.status}
                        </span>
                    </div>

                    {/* Patient Information */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <User className="w-5 h-5 text-blue-600" />
                            Patient Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Name</p>
                                <p className="text-sm font-medium text-gray-900">{order.patientName}</p>
                            </div>
                        </div>
                    </div>

                    {/* Medication Details */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <Pill className="w-5 h-5 text-blue-600" />
                            Medication Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Medication Name</p>
                                <p className="text-sm font-medium text-gray-900">{order.medicationName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Dosage</p>
                                <p className="text-sm font-medium text-gray-900">{order.dosage}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Quantity</p>
                                <p className="text-sm font-medium text-gray-900">{order.quantity}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Refills</p>
                                <p className="text-sm font-medium text-gray-900">{order.refills}</p>
                            </div>
                        </div>
                    </div>

                    {/* Pharmacy Information */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-violet-600" />
                            Pharmacy Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Pharmacy Name</p>
                                <p className="text-sm font-medium text-gray-900">{pharmacy?.name || 'N/A'}</p>
                            </div>
                            {pharmacy && (
                                <>
                                    <div>
                                        <p className="text-sm text-gray-500">Address</p>
                                        <p className="text-sm font-medium text-gray-900">{pharmacy.address}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Phone</p>
                                        <p className="text-sm font-medium text-gray-900">{pharmacy.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="text-sm font-medium text-gray-900">{pharmacy.email}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Prescription Information */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            Prescription Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Prescribed By</p>
                                <p className="text-sm font-medium text-gray-900">{order.prescribedBy}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Date Prescribed</p>
                                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    {order.date}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 p-6">
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsModal;
