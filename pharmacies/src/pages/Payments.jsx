import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { CreditCard, Edit, Trash2 } from 'lucide-react';
// All data now comes from backend API
const initialPayments = [];
import { UserRole } from '../constants/userRoles';

const MPPayments = () => {
  const { hasAccess, user } = useAuth();
  const { selectedPharmacy } = usePharmacySelection();
  const [payments, setPayments] = useState(initialPayments);
  const isFullAdmin = user?.isAdmin === true || user?.role === UserRole.SUPER_ADMIN;

  if (!hasAccess('pharmacy')) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!selectedPharmacy) {
    return <Navigate to="/" replace />;
  }

  const filteredPayments = useMemo(() => {
    if (!selectedPharmacy) return payments;
    return payments.filter(p => p.providerId === selectedPharmacy.id);
  }, [payments, selectedPharmacy]);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this payment record?')) return;
    setPayments(payments.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Pharmacy Payments
          </h1>
          <p className="text-gray-600 mt-1">Track payment transactions and invoices</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Invoice</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Method</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPayments.map(payment => (
                <tr key={payment.id} className="hover:bg-violet-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-xs text-gray-900">{payment.invoiceNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.patientName}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">${payment.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.paymentMethod}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${payment.status === 'Paid' ? 'bg-green-100 text-green-800' :
                        payment.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                      }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.orderId}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-violet-600 hover:text-violet-900 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      {isFullAdmin && (
                        <button
                          onClick={() => handleDelete(payment.id)}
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

export default MPPayments;
