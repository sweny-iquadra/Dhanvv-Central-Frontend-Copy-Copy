export const PaymentStatus = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    PAID: 'PAID',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED'
};

export const getPaymentStatusColor = (status) => {
    const colors = {
        [PaymentStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
        [PaymentStatus.PROCESSING]: 'bg-blue-100 text-blue-800',
        [PaymentStatus.PAID]: 'bg-green-100 text-green-800',
        [PaymentStatus.FAILED]: 'bg-red-100 text-red-800',
        [PaymentStatus.REFUNDED]: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
};
