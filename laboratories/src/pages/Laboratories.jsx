import { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { useToast } from '../contexts/ToastContext';
import { Building2, MapPin, Phone, Mail, Clock, Plus, SquarePen, Trash2 } from 'lucide-react';
import { initialLaboratories } from '../data/labData';
import AddLaboratoryModal from '../components/AddLaboratoryModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

const Laboratories = () => {
  const { user } = useAuth();
  const { selectLab } = useLabSelection();
  const toast = useToast();
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editLaboratory, setEditLaboratory] = useState(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, labId: null, labName: '' });
  const isAdmin = user?.isAdmin;

  // Load laboratories from localStorage or use initial data
  const [laboratories, setLaboratories] = useState(() => {
    const savedLabs = localStorage.getItem('laboratories');
    return savedLabs ? JSON.parse(savedLabs) : initialLaboratories;
  });

  // Save laboratories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('laboratories', JSON.stringify(laboratories));
  }, [laboratories]);

  const accessibleLabs = useMemo(() => {
    if (isAdmin) return laboratories;
    if (user?.labPermissions) {
      const labIds = Object.keys(user.labPermissions).map(Number);
      return laboratories.filter(lab => labIds.includes(lab.id));
    }
    return [];
  }, [user, isAdmin, laboratories]);

  const handleSelectLab = useCallback((lab) => {
    setSelectedRow(lab.id);
    setTimeout(() => {
      selectLab(lab);
      navigate('/orders');
    }, 300);
  }, [selectLab, navigate]);

  const handleAddLaboratory = (labData) => {
    if (editLaboratory) {
      setLaboratories(laboratories.map(lab => lab.id === labData.id ? labData : lab));
      toast.success(`Laboratory "${labData.name}" updated successfully!`);
    } else {
      setLaboratories([...laboratories, labData]);
      toast.success(`Laboratory "${labData.name}" created successfully!`);
    }
    handleCloseModal();
  };

  const handleEditClick = (e, lab) => {
    e.stopPropagation();
    setEditLaboratory(lab);
    setShowAddModal(true);
  };

  const handleDeleteClick = (e, labId, labName) => {
    e.stopPropagation();
    setDeleteConfirmation({ isOpen: true, labId, labName });
  };

  const handleConfirmDelete = () => {
    const labName = deleteConfirmation.labName;
    setLaboratories(laboratories.filter(lab => lab.id !== deleteConfirmation.labId));
    setDeleteConfirmation({ isOpen: false, labId: null, labName: '' });
    toast.success(`Laboratory "${labName}" deleted successfully!`);
  };

  const handleCancelDelete = () => {
    setDeleteConfirmation({ isOpen: false, labId: null, labName: '' });
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditLaboratory(null);
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Laboratories</h1>
            <p className="text-gray-600">View all laboratory locations</p>
          </div>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg font-semibold"
          >
            <Plus className="w-5 h-5" />
            Add Laboratory
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Laboratory</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Hours</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                {isAdmin && <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {accessibleLabs.map(lab => (
                <tr
                  key={lab.id}
                  onClick={() => handleSelectLab(lab)}
                  className={`cursor-pointer transition-all duration-200 ${selectedRow === lab.id
                    ? 'bg-violet-100 border-l-4 border-violet-600'
                    : 'hover:bg-violet-50/50'
                    }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-violet-100 rounded-lg">
                        <Building2 className="w-5 h-5 text-violet-600" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{lab.name}</div>
                        <div className="text-sm text-gray-500">Est. {lab.established}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-900">
                        <Phone className="w-4 h-4 text-violet-600" />
                        <span>{lab.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4 text-violet-600" />
                        <span className="truncate">{lab.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-2 text-sm text-gray-900 max-w-xs">
                      <MapPin className="w-4 h-4 text-violet-600 mt-0.5 flex-shrink-0" />
                      <span>{lab.address}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      <Clock className="w-4 h-4 text-violet-600" />
                      <span>{lab.operatingHours}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${lab.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                      {lab.status}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleEditClick(e, lab)}
                          className="p-2 hover:bg-violet-100 text-violet-600 rounded-lg transition-colors"
                          title="Edit Laboratory"
                        >
                          <SquarePen className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(e, lab.id, lab.name)}
                          className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                          title="Delete Laboratory"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {accessibleLabs.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 font-semibold">No laboratories found</p>
          </div>
        )}
      </div>

      <AddLaboratoryModal
        isOpen={showAddModal}
        onClose={handleCloseModal}
        onAddLaboratory={handleAddLaboratory}
        editLaboratory={editLaboratory}
      />

      <ConfirmationDialog
        isOpen={deleteConfirmation.isOpen}
        title="Delete Laboratory"
        message={`Are you sure you want to delete "${deleteConfirmation.labName}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default Laboratories;
