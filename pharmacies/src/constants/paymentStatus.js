export const PaymentStatus = {
    PAID: 'Paid',
    PENDING: 'Pending',
    PROCESSING: 'Processing',
    FAILED: 'Failed',
    REFUNDED: 'Refunded',
    CANCELLED: 'Cancelled',
};

export const getPaymentStatusColor = (status) => {
    switch (status) {
        case PaymentStatus.PAID:
            return 'text-green-700 bg-green-50';
        case PaymentStatus.PENDING:
            return 'text-yellow-700 bg-yellow-50';
        case PaymentStatus.PROCESSING:
            return 'text-blue-700 bg-blue-50';
        case PaymentStatus.FAILED:
            return 'text-red-700 bg-red-50';
        case PaymentStatus.REFUNDED:
            return 'text-purple-700 bg-purple-50';
        case PaymentStatus.CANCELLED:
            return 'text-gray-700 bg-gray-50';
        default:
            return 'text-gray-700 bg-gray-50';
    }
};

export const getPaymentStatusIcon = (status) => {
    switch (status) {
        case PaymentStatus.PAID:
            return 'CheckCircle';
        case PaymentStatus.PENDING:
            return 'Clock';
        case PaymentStatus.PROCESSING:
            return 'Clock';
        case PaymentStatus.FAILED:
            return 'XCircle';
        case PaymentStatus.REFUNDED:
            return 'RotateCcw';
        case PaymentStatus.CANCELLED:
            return 'XCircle';
        default:
            return 'Clock';
    }
};
