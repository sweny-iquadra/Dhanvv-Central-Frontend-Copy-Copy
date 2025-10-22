import { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import {
    Users, Shield, Edit, Trash2, Plus, Check, X, Eye, EyeOff,
    Building2, Search, Filter, UserCheck, UserX, Calendar, Mail,
    Copy, RotateCcw, CheckCircle2, XCircle
} from 'lucide-react';
// All data now comes from backend API
const initialUsers = [];
const medicineProviders = [];
import { hasUserManagementAccess } from '../constants/userRoles';
import AddUserModal from '../components/AddUserModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

const UserManagement = () => {
    const { hasAccess, user } = useAuth();
    const toast = useToast();
    const navigate = useNavigate();

    // Load users from localStorage or use initial users
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('pharmacyUsers');
        return savedUsers ? JSON.parse(savedUsers) : initialUsers;
    });

    // Save users to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('pharmacyUsers', JSON.stringify(users));
    }, [users]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, userId: null, userName: '' });

    const isFullAdmin = hasUserManagementAccess(user);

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

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.username.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || u.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const statuses = ['All', 'Active', 'Inactive'];

    // Count users with admin access (based on role, not pharmacyPermissions)
    const usersWithManagementAccess = users.filter(u => u.isAdmin === true).length;

    const handleAddUser = (newUser) => {
        setUsers([...users, newUser]);
        toast.success(`User "${newUser.name}" created successfully!`);
    };

    const handleDeleteClick = (userId, userName) => {
        setDeleteConfirmation({
            isOpen: true,
            userId,
            userName
        });
    };

    const handleConfirmDelete = () => {
        const userName = deleteConfirmation.userName;
        try {
            setUsers(users.filter(u => u.id !== deleteConfirmation.userId));
            setDeleteConfirmation({ isOpen: false, userId: null, userName: '' });
            toast.success(`User "${userName}" has been deleted successfully`);
        } catch (error) {
            toast.error(`Failed to delete user "${userName}". Please try again.`);
        }
    };

    const handleCancelDelete = () => {
        setDeleteConfirmation({ isOpen: false, userId: null, userName: '' });
    };

    const handleToggleStatus = (userId) => {
        const targetUser = users.find(u => u.id === userId);
        const newStatus = targetUser.status === 'Active' ? 'Inactive' : 'Active';
        setUsers(users.map(u =>
            u.id === userId
                ? { ...u, status: newStatus }
                : u
        ));
        toast.info(`User "${targetUser.name}" status changed to ${newStatus}`);
    };

    const viewPermissions = (user) => {
        navigate(`/user-management/view-permissions/${user.id}`);
    };

    const editPermissions = (user) => {
        navigate(`/user-management/edit-permissions/${user.id}`);
    };

    const getPharmacyNames = (pharmacyPermissions) => {
        if (!pharmacyPermissions) return '';
        const pharmacyIds = Object.keys(pharmacyPermissions).map(Number);
        return pharmacyIds.map(id => {
            const pharmacy = medicineProviders.find(p => p.id === id);
            return pharmacy ? pharmacy.name : `Pharmacy ${id}`;
        }).join(', ');
    };

    const getPharmacyCount = (pharmacyPermissions) => {
        if (!pharmacyPermissions) return 0;
        return Object.keys(pharmacyPermissions).length;
    };

    const menuItems = [
        { key: 'overview', label: 'Overview', icon: Building2 },
        { key: 'employees', label: 'Employees', icon: Users },
        { key: 'inventory', label: 'Inventory', icon: Shield },
        { key: 'prescriptions', label: 'Prescriptions', icon: Shield },
        { key: 'deliveries', label: 'Deliveries', icon: Shield },
        { key: 'payments', label: 'Payments', icon: Shield },
        { key: 'communications', label: 'Communications', icon: Shield }
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                        User Management
                    </h1>
                    <p className="text-gray-600 mt-1">Manage user access, permissions, and pharmacy assignments</p>
                </div>
                <button
                    onClick={() => setShowAddUserModal(true)}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                    <Plus className="w-5 h-5" />
                    <span className="font-semibold">Add User</span>
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl shadow-lg p-5 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm font-medium">Total Users</p>
                            <p className="text-3xl font-bold mt-1">{users.length}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg p-5 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm font-medium">Active Users</p>
                            <p className="text-3xl font-bold mt-1">{users.filter(u => u.status === 'Active').length}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg">
                            <UserCheck className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-5 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm font-medium">Management Access</p>
                            <p className="text-3xl font-bold mt-1">{usersWithManagementAccess}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg">
                            <Shield className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-5 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm font-medium">Inactive Users</p>
                            <p className="text-3xl font-bold mt-1">{users.filter(u => u.status === 'Inactive').length}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg">
                            <UserX className="w-6 h-6" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-violet-100">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or username..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all bg-white appearance-none cursor-pointer min-w-[180px]"
                        >
                            {statuses.map(status => (
                                <option key={status} value={status}>{status} {status !== 'All' ? 'Status' : 'Statuses'}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">User</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Pharmacy Access</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Last Login</th>
                                <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="hover:bg-violet-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                            <div className="flex items-center text-sm text-gray-500 mt-1">
                                                <Mail className="w-3 h-3 mr-1" />
                                                {user.email}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-1">@{user.username}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleToggleStatus(user.id)}
                                            className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center space-x-1 ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}
                                        >
                                            {user.status === 'Active' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                            <span>{user.status}</span>
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-600">
                                            <div className="flex items-center space-x-1">
                                                <Building2 className="w-4 h-4 text-violet-600" />
                                                <span className="font-medium">{getPharmacyCount(user.pharmacyPermissions)} pharmacy{getPharmacyCount(user.pharmacyPermissions) > 1 ? 'ies' : ''}</span>
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1 truncate max-w-xs">
                                                {getPharmacyNames(user.pharmacyPermissions)}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            {user.lastLogin}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                onClick={() => viewPermissions(user)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg"
                                                title="View Permissions"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => editPermissions(user)}
                                                className="text-violet-600 hover:text-violet-800 transition-colors p-2 hover:bg-violet-50 rounded-lg"
                                                title="Edit Permissions"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(user.id, user.name)}
                                                className="text-red-600 hover:text-red-800 transition-colors p-2 hover:bg-red-50 rounded-lg"
                                                title="Delete User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredUsers.length === 0 && (
                    <div className="p-12 text-center">
                        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No users found</p>
                        <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
                    </div>
                )}
            </div>

            {/* Add User Modal */}
            <AddUserModal
                isOpen={showAddUserModal}
                onClose={() => setShowAddUserModal(false)}
                onAddUser={handleAddUser}
            />

            {/* Delete Confirmation Dialog */}
            <ConfirmationDialog
                isOpen={deleteConfirmation.isOpen}
                title="Delete User"
                message={`Are you sure you want to delete "${deleteConfirmation.userName}"? This action cannot be undone and will remove all their permissions and access.`}
                confirmText="Delete User"
                cancelText="Cancel"
                type="danger"
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
            />
        </div>
    );
};

export default UserManagement;
