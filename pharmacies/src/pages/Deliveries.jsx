import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { Truck, Edit, Trash2 } from 'lucide-react';
// All data now comes from backend API
const initialDeliveries = [];
import { UserRole } from '../constants/userRoles';

const MPDeliveries = () => {
  const { hasAccess, user } = useAuth();
  const { selectedPharmacy } = usePharmacySelection();
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const isFullAdmin = user?.isAdmin === true || user?.role === UserRole.SUPER_ADMIN;

  if (!hasAccess('pharmacy')) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!selectedPharmacy) {
    return <Navigate to="/" replace />;
  }

  const filteredDeliveries = useMemo(() => {
    if (!selectedPharmacy) return deliveries;
    return deliveries.filter(d => d.providerId === selectedPharmacy.id);
  }, [deliveries, selectedPharmacy]);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    setDeliveries(deliveries.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Deliveries
          </h1>
          <p className="text-gray-600 mt-1">Track medicine delivery orders and status</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Address</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Assigned To</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Scheduled</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Tracking</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDeliveries.map(delivery => (
                <tr key={delivery.id} className="hover:bg-violet-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{delivery.orderId}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{delivery.patientName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{delivery.address}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${delivery.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        delivery.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                      }`}>
                      {delivery.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{delivery.assignedTo}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{delivery.scheduledDate}</td>
                  <td className="px-6 py-4 text-sm font-mono text-xs text-gray-900">{delivery.trackingNumber}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-violet-600 hover:text-violet-900 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      {isFullAdmin && (
                        <button
                          onClick={() => handleDelete(delivery.id)}
                          className="text-red-600 hover:text-red-900 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MPDeliveries;
