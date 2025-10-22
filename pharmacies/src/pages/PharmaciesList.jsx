import { useState, useMemo, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import {
    Building2, Search, Filter, MapPin, Phone, Mail, Clock,
    ChevronLeft, ChevronRight, Package, Plus, Edit, Trash2, Activity
} from 'lucide-react';
import { apiRequestWithAuth, API_CONFIG } from '../config/api';
import { UserRole } from '../constants/userRoles';
import AddPharmacyModal from '../components/AddPharmacyModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

const ITEMS_PER_PAGE = 20;

const PharmaciesList = () => {
    const { hasAccess, user } = useAuth();
    const { selectPharmacy } = usePharmacySelection();
    const navigate = useNavigate();
    const toast = useToast();

    // Check if user is admin (can perform CRUD operations)
    const isAdmin = user?.isAdmin === true;

    const [pharmacies, setPharmacies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editPharmacy, setEditPharmacy] = useState(null);
    const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, pharmacyId: null, pharmacyName: '' });

    // Fetch pharmacies from API
    useEffect(() => {
        const fetchPharmacies = async () => {
            setIsLoading(true);
            const result = await apiRequestWithAuth(API_CONFIG.endpoints.getPharmacies, {
                method: 'GET',
            });

            if (result.success && result.data && result.data.data) {
                setPharmacies(result.data.data);
            } else {
                toast.error(result.error || 'Failed to load pharmacies');
            }
            setIsLoading(false);
        };

        if (hasAccess('pharmacy')) {
            fetchPharmacies();
        }
    }, [hasAccess, toast]);

    if (!hasAccess('pharmacy')) {
        return <Navigate to="/dashboard" replace />;
    }

    // All users with pharmacy access see all pharmacies
    const accessibleProviders = useMemo(() => {
        return pharmacies;
    }, [pharmacies]);

    // Filter and search
    const filteredProviders = useMemo(() => {
        return accessibleProviders.filter(provider => {
            const matchesSearch =
                provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                provider.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (provider.phone && provider.phone.includes(searchTerm));
            const matchesFilter = filterType === 'All' ||
                (filterType === 'Active' && provider.isActive) ||
                (filterType === 'Inactive' && !provider.isActive);
            return matchesSearch && matchesFilter;
        });
    }, [accessibleProviders, searchTerm, filterType]);

    // Pagination
    const totalPages = Math.ceil(filteredProviders.length / ITEMS_PER_PAGE);
    const paginatedProviders = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProviders.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredProviders, currentPage]);

    const pharmacyStatuses = ['All', 'Active', 'Inactive'];

    const handleRowClick = (pharmacy) => {
        selectPharmacy(pharmacy);
        navigate('/employees');
    };

    const handleAddPharmacy = (pharmacyData) => {
        if (editPharmacy) {
            // Update existing pharmacy
            setPharmacies(pharmacies.map(p => p._id === pharmacyData._id ? pharmacyData : p));
            toast.success(`Pharmacy "${pharmacyData.name}" updated successfully!`);
            setEditPharmacy(null);
        } else {
            // Add new pharmacy
            setPharmacies([...pharmacies, pharmacyData]);
            toast.success(`Pharmacy "${pharmacyData.name}" created successfully!`);
        }
        setShowAddModal(false);
    };

    const handleEditClick = (pharmacy) => {
        setEditPharmacy(pharmacy);
        setShowAddModal(true);
    };

    const handleDeleteClick = (pharmacyId, pharmacyName) => {
        setDeleteConfirmation({ isOpen: true, pharmacyId, pharmacyName });
    };

    const handleConfirmDelete = () => {
        const pharmacyName = deleteConfirmation.pharmacyName;
        setPharmacies(pharmacies.filter(p => p._id !== deleteConfirmation.pharmacyId));
        setDeleteConfirmation({ isOpen: false, pharmacyId: null, pharmacyName: '' });
        toast.success(`Pharmacy "${pharmacyName}" deleted successfully!`);
    };

    const handleCancelDelete = () => {
        setDeleteConfirmation({ isOpen: false, pharmacyId: null, pharmacyName: '' });
    };

    const handleCloseModal = () => {
        setShowAddModal(false);
        setEditPharmacy(null);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                            <Building2 className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Pharmacies</h1>
                            <p className="text-violet-100 mt-1">
                                {filteredProviders.length} {filteredProviders.length === 1 ? 'pharmacy' : 'pharmacies'} available
                            </p>
                        </div>
                    </div>
                    {isAdmin && (
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-white text-violet-700 rounded-lg hover:bg-violet-50 transition-all shadow-lg font-semibold"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Add Pharmacy</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Search and Filter Bar */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by name, address, or contact..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-gray-400" />
                        <select
                            value={filterType}
                            onChange={(e) => {
                                setFilterType(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        >
                            {pharmacyStatuses.map(status => (
                                <option key={status} value={status}>{status === 'All' ? 'All Statuses' : status}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Pharmacies Table */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                {isLoading ? (
                    <div className="text-center py-12">
                        <Activity className="w-12 h-12 text-violet-300 mx-auto mb-3 animate-pulse" />
                        <p className="text-gray-500 font-medium">Loading pharmacies...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Pharmacy
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Location
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Contact
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        License
                                    </th>
                                    {isAdmin && (
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    )}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {paginatedProviders.map((pharmacy) => (
                                    <tr
                                        key={pharmacy._id}
                                        onClick={() => handleRowClick(pharmacy)}
                                        className="hover:bg-violet-50 transition-colors cursor-pointer"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-violet-100 rounded-lg">
                                                    <Building2 className="w-5 h-5 text-violet-600" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900">{pharmacy.name}</p>
                                                    <p className="text-sm text-gray-500">{pharmacy.license}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${pharmacy.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                                }`}>
                                                {pharmacy.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-start gap-2">
                                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-gray-600">{pharmacy.address}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <Phone className="w-4 h-4 text-gray-400" />
                                                    <span className="text-sm text-gray-600">{pharmacy.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Mail className="w-4 h-4 text-gray-400" />
                                                    <span className="text-sm text-gray-600">{pharmacy.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-600">
                                                <p>Max Delivery: {pharmacy.maxDeliveryRadius} km</p>
                                                <p className="text-xs text-gray-500 mt-1">Response: {pharmacy.responseTimeout}s</p>
                                            </div>
                                        </td>
                                        {isAdmin && (
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                                    <button
                                                        onClick={() => handleEditClick(pharmacy)}
                                                        className="p-2 text-violet-600 hover:bg-violet-100 rounded-lg transition-colors"
                                                        title="Edit Pharmacy"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteClick(pharmacy._id, pharmacy.name)}
                                                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                        title="Delete Pharmacy"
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
                )}

                {/* Empty State */}
                {!isLoading && filteredProviders.length === 0 && (
                    <div className="text-center py-12">
                        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No pharmacies found</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredProviders.length)} of {filteredProviders.length} pharmacies
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            <div className="flex items-center gap-1">
                                {[...Array(totalPages)].map((_, i) => {
                                    const pageNum = i + 1;
                                    if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)) {
                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => setCurrentPage(pageNum)}
                                                className={`px-3 py-1 rounded-lg text-sm font-medium ${currentPage === pageNum
                                                        ? 'bg-violet-600 text-white'
                                                        : 'hover:bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                                        return <span key={pageNum} className="text-gray-400 px-1">...</span>;
                                    }
                                    return null;
                                })}
                            </div>

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Add/Edit Pharmacy Modal */}
            <AddPharmacyModal
                isOpen={showAddModal}
                onClose={handleCloseModal}
                onAddPharmacy={handleAddPharmacy}
                editPharmacy={editPharmacy}
            />

            {/* Delete Confirmation Dialog */}
            <ConfirmationDialog
                isOpen={deleteConfirmation.isOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Pharmacy"
                message={`Are you sure you want to delete "${deleteConfirmation.pharmacyName}"? This action cannot be undone.`}
                type="danger"
            />
        </div>
    );
};

export default PharmaciesList;
