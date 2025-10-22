import { X, User, Building2, Calendar, DollarSign, CreditCard, FileText } from 'lucide-react';
import { getPaymentStatusColor } from '../constants/paymentStatus';
// All data now comes from backend API
const medicineProviders = [];

const PaymentDetailsModal = ({ payment, onClose }) => {
    if (!payment) return null;

    const pharmacy = medicineProviders.find(p => p.id === payment.providerId);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-t-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Payment Details</h2>
                            <p className="text-green-100 mt-1">Payment #{payment.id}</p>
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
                    {/* Status and Amount */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Total Amount</h3>
                            <p className="text-3xl font-bold text-green-600 mt-1">${payment.amount.toFixed(2)}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getPaymentStatusColor(payment.status)}`}>
                            {payment.status}
                        </span>
                    </div>

                    {/* Patient Information */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <User className="w-5 h-5 text-green-600" />
                            Patient Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Patient Name</p>
                                <p className="text-sm font-medium text-gray-900">{payment.patientName}</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-green-600" />
                            Payment Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Payment Method</p>
                                <p className="text-sm font-medium text-gray-900">{payment.method}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Invoice Number</p>
                                <p className="text-sm font-medium text-gray-900">{payment.invoiceNumber || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Order ID</p>
                                <p className="text-sm font-medium text-gray-900">{payment.orderId || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Payment Date</p>
                                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    {payment.date}
                                </p>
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

export default PaymentDetailsModal;
