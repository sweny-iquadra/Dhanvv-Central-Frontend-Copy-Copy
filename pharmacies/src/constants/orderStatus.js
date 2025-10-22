export const OrderStatus = {
    PENDING: 'Pending',
    PROCESSING: 'Processing',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
    READY: 'Ready',
    FILLED: 'Filled',
};

export const DeliveryStatus = {
    PENDING: 'Pending',
    IN_TRANSIT: 'In Transit',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
    FAILED: 'Failed',
};

export const getOrderStatusColor = (status) => {
    switch (status) {
        case OrderStatus.COMPLETED:
        case OrderStatus.FILLED:
            return 'text-green-700 bg-green-50';
        case OrderStatus.PENDING:
            return 'text-yellow-700 bg-yellow-50';
        case OrderStatus.PROCESSING:
        case OrderStatus.READY:
            return 'text-blue-700 bg-blue-50';
        case OrderStatus.CANCELLED:
            return 'text-red-700 bg-red-50';
        default:
            return 'text-gray-700 bg-gray-50';
    }
};

export const getDeliveryStatusColor = (status) => {
    switch (status) {
        case DeliveryStatus.DELIVERED:
            return 'text-green-700 bg-green-50';
        case DeliveryStatus.PENDING:
            return 'text-yellow-700 bg-yellow-50';
        case DeliveryStatus.IN_TRANSIT:
            return 'text-blue-700 bg-blue-50';
        case DeliveryStatus.CANCELLED:
        case DeliveryStatus.FAILED:
            return 'text-red-700 bg-red-50';
        default:
            return 'text-gray-700 bg-gray-50';
    }
};

export const getOrderStatusIcon = (status) => {
    switch (status) {
        case OrderStatus.COMPLETED:
        case OrderStatus.FILLED:
            return 'CheckCircle';
        case OrderStatus.PENDING:
            return 'Clock';
        case OrderStatus.PROCESSING:
        case OrderStatus.READY:
            return 'AlertCircle';
        case OrderStatus.CANCELLED:
            return 'XCircle';
        default:
            return 'Clock';
    }
};

export const getDeliveryStatusIcon = (status) => {
    switch (status) {
        case DeliveryStatus.DELIVERED:
            return 'CheckCircle';
        case DeliveryStatus.PENDING:
            return 'Clock';
        case DeliveryStatus.IN_TRANSIT:
            return 'Truck';
        case DeliveryStatus.CANCELLED:
        case DeliveryStatus.FAILED:
            return 'XCircle';
        default:
            return 'Clock';
    }
};
