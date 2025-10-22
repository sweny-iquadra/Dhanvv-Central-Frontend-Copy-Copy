import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { FileText, Edit, Trash2 } from 'lucide-react';
// All data now comes from backend API
const initialPrescriptions = [];
import { UserRole } from '../constants/userRoles';

const MPPrescriptions = () => {
  const { hasAccess, user } = useAuth();
  const { selectedPharmacy } = usePharmacySelection();
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const isFullAdmin = user?.isAdmin === true || user?.role === UserRole.SUPER_ADMIN;

  if (!hasAccess('pharmacy')) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!selectedPharmacy) {
    return <Navigate to="/" replace />;
  }

  const filteredPrescriptions = useMemo(() => {
    if (!selectedPharmacy) return prescriptions;
    return prescriptions.filter(p => p.providerId === selectedPharmacy.id);
  }, [prescriptions, selectedPharmacy]);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this prescription?')) return;
    setPrescriptions(prescriptions.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Prescriptions
          </h1>
          <p className="text-gray-600 mt-1">Manage patient prescriptions and orders</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Medicines</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Urgency</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPrescriptions.map(prescription => (
                <tr key={prescription.id} className="hover:bg-violet-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{prescription.patientName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{prescription.patientContact}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{prescription.doctorName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{prescription.prescriptionDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{prescription.medicines}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${prescription.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        prescription.status === 'Ready' ? 'bg-blue-100 text-blue-800' :
                          prescription.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                      }`}>
                      {prescription.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${prescription.urgency === 'High' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                      {prescription.urgency}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-violet-600 hover:text-violet-900 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      {isFullAdmin && (
                        <button
                          onClick={() => handleDelete(prescription.id)}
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

export default MPPrescriptions;
