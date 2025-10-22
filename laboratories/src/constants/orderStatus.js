export const OrderStatus = {
    RECEIVED: 'RECEIVED',
    ASSIGNED: 'ASSIGNED',
    IN_PROGRESS: 'IN_PROGRESS',
    TESTING: 'TESTING',
    READY: 'READY',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED'
};

export const getOrderStatusColor = (status) => {
    const colors = {
        [OrderStatus.RECEIVED]: 'bg-blue-100 text-blue-800',
        [OrderStatus.ASSIGNED]: 'bg-purple-100 text-purple-800',
        [OrderStatus.IN_PROGRESS]: 'bg-yellow-100 text-yellow-800',
        [OrderStatus.TESTING]: 'bg-orange-100 text-orange-800',
        [OrderStatus.READY]: 'bg-green-100 text-green-800',
        [OrderStatus.COMPLETED]: 'bg-gray-100 text-gray-800',
        [OrderStatus.CANCELLED]: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getOrderStatusLabel = (status) => {
    const labels = {
        [OrderStatus.RECEIVED]: 'Received',
        [OrderStatus.ASSIGNED]: 'Assigned',
        [OrderStatus.IN_PROGRESS]: 'In Progress',
        [OrderStatus.TESTING]: 'Testing',
        [OrderStatus.READY]: 'Ready',
        [OrderStatus.COMPLETED]: 'Completed',
        [OrderStatus.CANCELLED]: 'Cancelled'
    };
    return labels[status] || status;
};
