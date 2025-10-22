import { useState, useEffect } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import {
    Edit, Building2, Search, X, Shield, ArrowLeft, CheckCircle2, XCircle
} from 'lucide-react';
// All data now comes from backend API
const medicineProviders = [];
import { hasUserManagementAccess } from '../constants/userRoles';
import { Users } from 'lucide-react';

const EditPermissions = () => {
    const { hasAccess, user } = useAuth();
    const toast = useToast();
    const navigate = useNavigate();
    const { userId } = useParams();

    // Get user from localStorage
    const [selectedUser, setSelectedUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedUsers = localStorage.getItem('pharmacyUsers');
        if (savedUsers) {
            const users = JSON.parse(savedUsers);
            const foundUser = users.find(u => u.id === parseInt(userId));
            setSelectedUser(foundUser || null);
        }
        setIsLoading(false);
    }, [userId]);

    const [editedPermissions, setEditedPermissions] = useState(null);
    const [activeTab, setActiveTab] = useState(null);
    const [pharmacySearch, setPharmacySearch] = useState('');
    const [moduleSearch, setModuleSearch] = useState('');

    const isFullAdmin = hasUserManagementAccess(user);

    useEffect(() => {
        if (selectedUser?.pharmacyPermissions) {
            setEditedPermissions(JSON.parse(JSON.stringify(selectedUser.pharmacyPermissions)));
            const pharmacyIds = Object.keys(selectedUser.pharmacyPermissions);
            setActiveTab(pharmacyIds[0] || null);
        }
    }, [selectedUser]);

    // Clear active tab when pharmacy search filters them out
    useEffect(() => {
        if (pharmacySearch && editedPermissions && activeTab) {
            const filteredPharmacies = Object.keys(editedPermissions)
                .filter(pharmacyId => {
                    const pharmacy = medicineProviders.find(p => p.id === Number(pharmacyId));
                    return pharmacy?.name.toLowerCase().includes(pharmacySearch.toLowerCase());
                });
            if (!filteredPharmacies.includes(activeTab)) {
                setActiveTab(filteredPharmacies[0] || null);
            }
        }
    }, [pharmacySearch, editedPermissions, activeTab]);

    if (!hasAccess('pharmacy')) {
        return <Navigate to="/dashboard" replace />;
    }

    if (!isFullAdmin) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
                    <p className="text-gray-600">You don't have permission to access User Management</p>
                </div>
            </div>
        );
    }

    // Show loading state while fetching user
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-violet-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading user data...</p>
                </div>
            </div>
        );
    }

    // If user not found after loading, redirect to user management
    if (!selectedUser) {
        return <Navigate to="/user-management" replace />;
    }

    // If user doesn't have pharmacyPermissions, show message that this requires backend integration
    if (!selectedUser.pharmacyPermissions || Object.keys(selectedUser.pharmacyPermissions).length === 0) {
        return (
            <div className="p-6 max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <button
                        onClick={() => navigate('/user-management')}
                        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to User Management</span>
                    </button>
                    <div className="text-center py-12">
                        <Shield className="w-16 h-16 text-violet-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Permission Management Not Available</h2>
                        <p className="text-gray-600 mb-2">
                            This user's permissions are managed by the backend API.
                        </p>
                        <p className="text-sm text-gray-500">
                            Contact your system administrator to modify user permissions.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // If editedPermissions haven't been set yet, show a loading state
    if (!editedPermissions) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-violet-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading permissions...</p>
                </div>
            </div>
        );
    }

    const menuItems = [
        { key: 'overview', label: 'Overview', icon: Building2 },
        { key: 'employees', label: 'Employees', icon: Users },
        { key: 'inventory', label: 'Inventory', icon: Shield },
        { key: 'prescriptions', label: 'Prescriptions', icon: Shield },
        { key: 'deliveries', label: 'Deliveries', icon: Shield },
        { key: 'payments', label: 'Payments', icon: Shield },
        { key: 'communications', label: 'Communications', icon: Shield }
    ];

    const handleGrantAll = (pharmacyId) => {
        setEditedPermissions(prev => {
            const updatedPharmacy = {};
            Object.keys(prev[pharmacyId]).forEach(module => {
                if (module === 'userManagement') {
                    updatedPharmacy[module] = prev[pharmacyId][module];
                } else {
                    updatedPharmacy[module] = { view: true, create: true, edit: true, delete: true };
                }
            });
            return {
                ...prev,
                [pharmacyId]: updatedPharmacy
            };
        });
    };

    const handleRevokeAll = (pharmacyId) => {
        setEditedPermissions(prev => {
            const updatedPharmacy = {};
            Object.keys(prev[pharmacyId]).forEach(module => {
                if (module === 'userManagement') {
                    updatedPharmacy[module] = prev[pharmacyId][module];
                } else {
                    updatedPharmacy[module] = { view: false, create: false, edit: false, delete: false };
                }
            });
            return {
                ...prev,
                [pharmacyId]: updatedPharmacy
            };
        });
    };

    const handleToggleModule = (pharmacyId, moduleKey, enable) => {
        setEditedPermissions(prev => ({
            ...prev,
            [pharmacyId]: {
                ...prev[pharmacyId],
                [moduleKey]: { view: enable, create: enable, edit: enable, delete: enable }
            }
        }));
    };

    const handlePermissionToggle = (pharmacyId, module, operation) => {
        setEditedPermissions(prev => ({
            ...prev,
            [pharmacyId]: {
                ...prev[pharmacyId],
                [module]: {
                    ...prev[pharmacyId][module],
                    [operation]: !prev[pharmacyId][module][operation]
                }
            }
        }));
    };

    const handleSavePermissions = () => {
        // Update user permissions in localStorage
        const savedUsers = localStorage.getItem('pharmacyUsers');
        if (savedUsers) {
            const users = JSON.parse(savedUsers);
            const updatedUsers = users.map(u =>
                u.id === selectedUser.id
                    ? { ...u, pharmacyPermissions: editedPermissions }
                    : u
            );
            localStorage.setItem('pharmacyUsers', JSON.stringify(updatedUsers));
        }

        toast.success(`Permissions updated successfully for ${selectedUser.name}`);
        navigate('/user-management');
    };

    const handleCancel = () => {
        navigate('/user-management');
    };

    const filteredPharmacies = Object.keys(editedPermissions)
        .filter(pharmacyId => {
            const pharmacy = medicineProviders.find(p => p.id === Number(pharmacyId));
            return pharmacy?.name.toLowerCase().includes(pharmacySearch.toLowerCase());
        });

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white rounded-2xl shadow-2xl p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleCancel}
                            className="p-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <Edit className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Edit Permissions</h1>
                            <p className="text-purple-100 mt-1">{selectedUser.name} - Manage pharmacy access efficiently</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pharmacy Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center gap-4 px-6 py-4">
                        <Search className="w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search pharmacies..."
                            value={pharmacySearch}
                            onChange={(e) => setPharmacySearch(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                        />
                        {pharmacySearch && (
                            <button
                                onClick={() => setPharmacySearch('')}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <span className="text-sm text-gray-600 font-medium">
                            {Object.keys(editedPermissions).length} Pharmacies
                        </span>
                    </div>

                    {filteredPharmacies.length === 0 ? (
                        <div className="px-6 py-8 text-center">
                            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-600 font-medium">No pharmacies found</p>
                            <p className="text-gray-400 text-sm mt-1">No pharmacy matches "{pharmacySearch}"</p>
                            <button
                                onClick={() => setPharmacySearch('')}
                                className="mt-3 px-4 py-2 text-sm bg-violet-50 text-violet-600 rounded-lg hover:bg-violet-100 transition-colors"
                            >
                                Clear Search
                            </button>
                        </div>
                    ) : (
                        <div className="flex overflow-x-auto px-6">
                            {filteredPharmacies.map(pharmacyId => {
                                const pharmacy = medicineProviders.find(p => p.id === Number(pharmacyId));
                                return (
                                    <button
                                        key={pharmacyId}
                                        onClick={() => setActiveTab(pharmacyId)}
                                        className={`px-4 py-3 font-semibold whitespace-nowrap border-b-2 transition-all ${activeTab === pharmacyId
                                                ? 'border-violet-600 text-violet-600 bg-white'
                                                : 'border-transparent text-gray-600 hover:text-violet-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-4 h-4" />
                                            {pharmacy?.name || `Pharmacy ${pharmacyId}`}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Permission Table */}
                {activeTab && editedPermissions[activeTab] && filteredPharmacies.includes(activeTab) && (
                    <div className="p-6 bg-gradient-to-br from-gray-50 to-purple-50/30">
                        {/* Module Search */}
                        <div className="mb-4 flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow border border-gray-200">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search modules (e.g. Inventory, Employees)..."
                                value={moduleSearch}
                                onChange={(e) => setModuleSearch(e.target.value)}
                                className="flex-1 outline-none text-sm"
                            />
                            {moduleSearch && (
                                <button
                                    onClick={() => setModuleSearch('')}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Bulk Actions */}
                        <div className="mb-4 flex items-center justify-between bg-white rounded-lg shadow-sm border border-violet-200 p-4">
                            <div className="flex items-center gap-2">
                                <Shield className="w-5 h-5 text-violet-600" />
                                <span className="font-semibold text-gray-900">Quick Actions:</span>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleGrantAll(activeTab)}
                                    className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold hover:bg-green-200 transition-all flex items-center gap-2"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    Grant All
                                </button>
                                <button
                                    onClick={() => handleRevokeAll(activeTab)}
                                    className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition-all flex items-center gap-2"
                                >
                                    <XCircle className="w-4 h-4" />
                                    Revoke All
                                </button>
                            </div>
                        </div>

                        {/* Permission Table */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">Module</th>
                                        <th className="px-4 py-4 text-center font-semibold w-28">View</th>
                                        <th className="px-4 py-4 text-center font-semibold w-28">Create</th>
                                        <th className="px-4 py-4 text-center font-semibold w-28">Edit</th>
                                        <th className="px-4 py-4 text-center font-semibold w-28">Delete</th>
                                        <th className="px-6 py-4 text-center font-semibold w-40">Quick Toggle</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {menuItems.filter(item => item.label.toLowerCase().includes(moduleSearch.toLowerCase())).length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-12 text-center">
                                                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                                <p className="text-gray-600 font-medium">No modules found</p>
                                                <p className="text-gray-400 text-sm mt-1">Try searching for "{moduleSearch}" - no matches found</p>
                                            </td>
                                        </tr>
                                    ) : (
                                        menuItems.filter(item => item.label.toLowerCase().includes(moduleSearch.toLowerCase())).map((menuItem, index) => {
                                            const perms = editedPermissions[activeTab][menuItem.key];
                                            const Icon = menuItem.icon;
                                            const allEnabled = Object.values(perms).every(Boolean);

                                            return (
                                                <tr key={menuItem.key} className={`hover:bg-violet-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-2 bg-violet-100 rounded-lg">
                                                                <Icon className="w-5 h-5 text-violet-600" />
                                                            </div>
                                                            <span className="font-semibold text-gray-900">{menuItem.label}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        <label className="inline-flex items-center justify-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={perms.view}
                                                                onChange={() => handlePermissionToggle(activeTab, menuItem.key, 'view')}
                                                                className="w-6 h-6 text-violet-600 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-violet-500 cursor-pointer"
                                                            />
                                                        </label>
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        <label className="inline-flex items-center justify-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={perms.create}
                                                                onChange={() => handlePermissionToggle(activeTab, menuItem.key, 'create')}
                                                                className="w-6 h-6 text-violet-600 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-violet-500 cursor-pointer"
                                                            />
                                                        </label>
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        <label className="inline-flex items-center justify-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={perms.edit}
                                                                onChange={() => handlePermissionToggle(activeTab, menuItem.key, 'edit')}
                                                                className="w-6 h-6 text-violet-600 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-violet-500 cursor-pointer"
                                                            />
                                                        </label>
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        <label className="inline-flex items-center justify-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={perms.delete}
                                                                onChange={() => handlePermissionToggle(activeTab, menuItem.key, 'delete')}
                                                                className="w-6 h-6 text-violet-600 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-violet-500 cursor-pointer"
                                                            />
                                                        </label>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <div className="flex gap-1 justify-center">
                                                            <button
                                                                onClick={() => handleToggleModule(activeTab, menuItem.key, true)}
                                                                disabled={allEnabled}
                                                                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${allEnabled
                                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                                                                    }`}
                                                                title="Enable all permissions"
                                                            >
                                                                All
                                                            </button>
                                                            <button
                                                                onClick={() => handleToggleModule(activeTab, menuItem.key, false)}
                                                                disabled={!Object.values(perms).some(Boolean)}
                                                                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${!Object.values(perms).some(Boolean)
                                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                                                                    }`}
                                                                title="Disable all permissions"
                                                            >
                                                                None
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 flex gap-3">
                <button
                    onClick={handleCancel}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSavePermissions}
                    className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-semibold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg"
                >
                    Save Permissions
                </button>
            </div>
        </div>
    );
};

export default EditPermissions;
