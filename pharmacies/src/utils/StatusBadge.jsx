export const StatusBadge = ({ status, type = 'default' }) => {
  const getStyles = () => {
    const baseStyles = 'px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center';

    const statusMap = {
      // Prescription statuses
      'Completed': 'bg-emerald-100 text-emerald-700',
      'Ready': 'bg-blue-100 text-blue-700',
      'Processing': 'bg-amber-100 text-amber-700',
      'Pending': 'bg-gray-100 text-gray-700',

      // Delivery statuses
      'Delivered': 'bg-emerald-100 text-emerald-700',
      'In Transit': 'bg-blue-100 text-blue-700',

      // Payment statuses
      'Paid': 'bg-emerald-100 text-emerald-700',

      // Communication statuses
      'Sent': 'bg-blue-100 text-blue-700',

      // Urgency
      'High': 'bg-red-100 text-red-700',
      'Normal': 'bg-gray-100 text-gray-700',

      // Communication types
      'Email': 'bg-blue-100 text-blue-700',
      'SMS': 'bg-green-100 text-green-700'
    };

    return `${baseStyles} ${statusMap[status] || 'bg-gray-100 text-gray-700'}`;
  };

  return (
    <span className={getStyles()}>
      {status}
    </span>
  );
};
