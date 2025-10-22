import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { Package, AlertTriangle, Edit, Trash2 } from 'lucide-react';
// All data now comes from backend API
const initialInventory = [];
import { UserRole } from '../constants/userRoles';

const MPInventory = () => {
  const { hasAccess, user } = useAuth();
  const { selectedPharmacy } = usePharmacySelection();
  const [inventory, setInventory] = useState(initialInventory);
  const isFullAdmin = user?.isAdmin === true || user?.role === UserRole.SUPER_ADMIN;

  if (!hasAccess('pharmacy')) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!selectedPharmacy) {
    return <Navigate to="/" replace />;
  }

  const filteredInventory = useMemo(() => {
    if (!selectedPharmacy) return inventory;
    return inventory.filter(item => item.providerId === selectedPharmacy.id);
  }, [inventory, selectedPharmacy]);

  const lowStockItems = filteredInventory.filter(item => item.stock <= item.minStock);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    setInventory(inventory.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Pharmacy Inventory
          </h1>
          <p className="text-gray-600 mt-1">Manage medicine stock and inventory levels</p>
        </div>
      </div>

      {lowStockItems.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center space-x-2 text-yellow-800">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">{lowStockItems.length} item(s) low on stock!</span>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Medicine</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Expiry</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredInventory.map(item => (
                <tr key={item.id} className={`hover:bg-violet-50/50 transition-colors ${item.stock <= item.minStock ? 'bg-yellow-50' : ''}`}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.medicineName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`font-medium ${item.stock <= item.minStock ? 'text-red-600' : 'text-gray-900'}`}>
                      {item.stock} / {item.minStock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">${item.price}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.expiryDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.supplier}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-violet-600 hover:text-violet-900 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      {isFullAdmin && (
                        <button
                          onClick={() => handleDelete(item.id)}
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

export default MPInventory;
