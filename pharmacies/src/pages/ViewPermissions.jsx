import { useState, useEffect } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    Eye, Building2, Search, X, Check, Mail, ArrowLeft, Shield,
    Users, CheckCircle2, XCircle
} from 'lucide-react';
// All data now comes from backend API
const medicineProviders = [];
import { hasUserManagementAccess } from '../constants/userRoles';

const ViewPermissions = () => {
    const { hasAccess, user } = useAuth();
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

    const [activeTab, setActiveTab] = useState(null);
    const [pharmacySearch, setPharmacySearch] = useState('');
    const [moduleSearch, setModuleSearch] = useState('');

    const isFullAdmin = hasUserManagementAccess(user);

    useEffect(() => {
        if (selectedUser?.pharmacyPermissions) {
            const pharmacyIds = Object.keys(selectedUser.pharmacyPermissions);
            setActiveTab(pharmacyIds[0] || null);
        }
    }, [selectedUser]);

    // Clear active tab when pharmacy search filters them out
    useEffect(() => {
        if (pharmacySearch && selectedUser?.pharmacyPermissions && activeTab) {
            const filteredPharmacies = Object.keys(selectedUser.pharmacyPermissions)
                .filter(pharmacyId => {
                    const pharmacy = medicineProviders.find(p => p.id === Number(pharmacyId));
                    return pharmacy?.name.toLowerCase().includes(pharmacySearch.toLowerCase());
                });
            if (!filteredPharmacies.includes(activeTab)) {
                setActiveTab(filteredPharmacies[0] || null);
            }
        }
    }, [pharmacySearch, selectedUser, activeTab]);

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
                        <Shield className="w-16 h-16 text-blue-500 mx-auto mb-4" />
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

    const menuItems = [
        { key: 'overview', label: 'Overview', icon: Building2 },
        { key: 'employees', label: 'Employees', icon: Users },
        { key: 'inventory', label: 'Inventory', icon: Shield },
        { key: 'prescriptions', label: 'Prescriptions', icon: Shield },
        { key: 'deliveries', label: 'Deliveries', icon: Shield },
        { key: 'payments', label: 'Payments', icon: Shield },
        { key: 'communications', label: 'Communications', icon: Shield }
    ];

    const filteredPharmacies = Object.keys(selectedUser.pharmacyPermissions || {})
        .filter(pharmacyId => {
            const pharmacy = medicineProviders.find(p => p.id === Number(pharmacyId));
            return pharmacy?.name.toLowerCase().includes(pharmacySearch.toLowerCase());
        });

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white rounded-2xl shadow-2xl p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/user-management')}
                            className="p-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <Eye className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">{selectedUser.name}</h1>
                            <p className="text-blue-100 mt-1 flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                {selectedUser.email}
                            </p>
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
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                            {Object.keys(selectedUser.pharmacyPermissions || {}).length} Pharmacies
                        </span>
                    </div>

                    {filteredPharmacies.length === 0 ? (
                        <div className="px-6 py-8 text-center">
                            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-600 font-medium">No pharmacies found</p>
                            <p className="text-gray-400 text-sm mt-1">No pharmacy matches "{pharmacySearch}"</p>
                            <button
                                onClick={() => setPharmacySearch('')}
                                className="mt-3 px-4 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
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
                                                ? 'border-blue-600 text-blue-600 bg-white'
                                                : 'border-transparent text-gray-600 hover:text-blue-600 hover:bg-gray-100'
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
                {activeTab && selectedUser.pharmacyPermissions[activeTab] && filteredPharmacies.includes(activeTab) && (
                    <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50/30">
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

                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">Module</th>
                                        <th className="px-4 py-4 text-center font-semibold w-24">View</th>
                                        <th className="px-4 py-4 text-center font-semibold w-24">Create</th>
                                        <th className="px-4 py-4 text-center font-semibold w-24">Edit</th>
                                        <th className="px-4 py-4 text-center font-semibold w-24">Delete</th>
                                        <th className="px-6 py-4 text-center font-semibold w-32">Status</th>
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
                                            const perms = selectedUser.pharmacyPermissions[activeTab][menuItem.key];
                                            const Icon = menuItem.icon;
                                            const enabledCount = Object.values(perms).filter(Boolean).length;

                                            return (
                                                <tr key={menuItem.key} className={`hover:bg-blue-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-2 bg-blue-100 rounded-lg">
                                                                <Icon className="w-5 h-5 text-blue-600" />
                                                            </div>
                                                            <span className="font-semibold text-gray-900">{menuItem.label}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        {perms.view ? (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                                                                <Check className="w-5 h-5 text-green-600" />
                                                            </div>
                                                        ) : (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                                                <X className="w-5 h-5 text-gray-400" />
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        {perms.create ? (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                                                                <Check className="w-5 h-5 text-green-600" />
                                                            </div>
                                                        ) : (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                                                <X className="w-5 h-5 text-gray-400" />
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        {perms.edit ? (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                                                                <Check className="w-5 h-5 text-green-600" />
                                                            </div>
                                                        ) : (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                                                <X className="w-5 h-5 text-gray-400" />
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-4 text-center">
                                                        {perms.delete ? (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                                                                <Check className="w-5 h-5 text-green-600" />
                                                            </div>
                                                        ) : (
                                                            <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                                                <X className="w-5 h-5 text-gray-400" />
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        {enabledCount === 4 ? (
                                                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1 justify-center">
                                                                <CheckCircle2 className="w-3 h-3" />
                                                                Full Access
                                                            </span>
                                                        ) : enabledCount === 0 ? (
                                                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold flex items-center gap-1 justify-center">
                                                                <XCircle className="w-3 h-3" />
                                                                No Access
                                                            </span>
                                                        ) : (
                                                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                                                                {enabledCount}/4 Enabled
                                                            </span>
                                                        )}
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
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <button
                    onClick={() => navigate('/user-management')}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                >
                    Back to User Management
                </button>
            </div>
        </div>
    );
};

export default ViewPermissions;
