import { useState, useEffect } from 'react';
import { X, User, Mail, Lock, FlaskConical, Shield, Search, AlertTriangle } from 'lucide-react';
import { laboratories } from '../data/labData';
import { UserRole } from '../constants/userRoles';

const AddUserModal = ({ isOpen, onClose, onAddUser }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        username: '',
        role: UserRole.LAB_USER,
        status: 'Active',
        selectedLabs: []
    });
    const [errors, setErrors] = useState({});
    const [labSearch, setLabSearch] = useState('');
    const [showAllLabs, setShowAllLabs] = useState(false);

    useEffect(() => {
        setShowAllLabs(false);
    }, [labSearch]);

    if (!isOpen) return null;

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (formData.selectedLabs.length === 0) {
            newErrors.labs = 'Select at least one laboratory';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const labPermissions = {};
            formData.selectedLabs.forEach(labId => {
                labPermissions[labId] = {
                    orders: { create: true, read: true, update: false, delete: false },
                    tests: { create: false, read: true, update: false, delete: false },
                    reports: { create: true, read: true, update: false, delete: false },
                    sampleCollection: { create: true, read: true, update: false, delete: false },
                    payments: { create: false, read: true, update: false, delete: false },
                    staff: { create: false, read: true, update: false, delete: false }
                };
            });

            const newUser = {
                id: Date.now(),
                username: formData.username,
                name: formData.name,
                email: formData.email,
                password: 'admin123',
                role: formData.role,
                status: formData.status,
                isAdmin: false,
                lastLogin: new Date().toLocaleDateString(),
                labPermissions
            };

            onAddUser(newUser);
            handleClose();
        }
    };

    const handleClose = () => {
        setFormData({
            name: '',
            email: '',
            username: '',
            role: UserRole.LAB_USER,
            status: 'Active',
            selectedLabs: []
        });
        setErrors({});
        setLabSearch('');
        setShowAllLabs(false);
        onClose();
    };

    const toggleLab = (labId) => {
        setFormData(prev => ({
            ...prev,
            selectedLabs: prev.selectedLabs.includes(labId)
                ? prev.selectedLabs.filter(id => id !== labId)
                : [...prev.selectedLabs, labId]
        }));
    };

    const allFilteredLabs = labSearch.trim()
        ? laboratories.filter(lab =>
            lab.name.toLowerCase().includes(labSearch.toLowerCase()) ||
            lab.address.toLowerCase().includes(labSearch.toLowerCase())
        )
        : laboratories;

    const filteredLabs = showAllLabs
        ? allFilteredLabs
        : allFilteredLabs.slice(0, 5);

    const hasMoreLabs = allFilteredLabs.length > 5;

    const getSelectedLabNames = () => {
        return formData.selectedLabs
            .map(id => {
                const lab = laboratories.find(l => l.id === id);
                return lab ? lab.name : null;
            })
            .filter(Boolean)
            .join(', ');
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">Add New User</h2>
                                <p className="text-purple-100 text-sm mt-1">Create a new user account with laboratory access</p>
                            </div>
                        </div>
                        <button
                            onClick={handleClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-violet-600" />
                                Full Name *
                            </div>
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter full name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-violet-600" />
                                Username *
                            </div>
                        </label>
                        <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.username ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter username"
                        />
                        {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-violet-600" />
                                Email Address *
                            </div>
                        </label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.email ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="user@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-bold text-amber-900">Demo Authentication Only</p>
                                <p className="text-xs text-amber-700 mt-1">
                                    Default password for all new users: <code className="px-1.5 py-0.5 bg-amber-200 rounded font-mono font-bold">admin123</code>
                                </p>
                                <p className="text-xs text-amber-700 mt-2">
                                    <strong>⚠️ Warning:</strong> This demo system stores credentials in localStorage for testing purposes only.
                                    <strong className="block mt-1">Never use this approach in production.</strong> Implement secure server-side authentication with proper password hashing (bcrypt/Argon2) and JWT/session management.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <FlaskConical className="w-4 h-4 text-violet-600" />
                                Assign Laboratories *
                            </div>
                        </label>

                        <div className="relative mb-3">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            <input
                                type="text"
                                value={labSearch}
                                onChange={(e) => setLabSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                                placeholder="Search laboratories..."
                            />
                        </div>

                        <div className="border-2 border-gray-300 rounded-lg p-4 max-h-60 overflow-y-auto">
                            <div className="space-y-2">
                                {filteredLabs.map(lab => (
                                    <label key={lab.id} className="flex items-start p-3 hover:bg-violet-50 rounded-lg cursor-pointer transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={formData.selectedLabs.includes(lab.id)}
                                            onChange={() => toggleLab(lab.id)}
                                            className="mt-1 w-4 h-4 text-violet-600 border-gray-300 rounded focus:ring-violet-500"
                                        />
                                        <div className="ml-3 flex-1">
                                            <div className="font-medium text-gray-900">{lab.name}</div>
                                            <div className="text-sm text-gray-600">{lab.address}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>

                            {filteredLabs.length === 0 && (
                                <p className="text-center text-gray-500 py-4">No laboratories found</p>
                            )}

                            {hasMoreLabs && !showAllLabs && (
                                <button
                                    type="button"
                                    onClick={() => setShowAllLabs(true)}
                                    className="w-full mt-3 py-2 text-violet-600 font-semibold hover:bg-violet-50 rounded-lg transition-colors"
                                >
                                    Show {allFilteredLabs.length - 5} more laboratories
                                </button>
                            )}
                        </div>

                        {formData.selectedLabs.length > 0 && (
                            <div className="mt-3 p-3 bg-violet-50 border border-violet-200 rounded-lg">
                                <p className="text-sm font-semibold text-violet-900 mb-1">
                                    Selected: {formData.selectedLabs.length} {formData.selectedLabs.length === 1 ? 'laboratory' : 'laboratories'}
                                </p>
                                <p className="text-xs text-violet-700">{getSelectedLabNames()}</p>
                            </div>
                        )}

                        {errors.labs && <p className="text-red-500 text-sm mt-2">{errors.labs}</p>}
                    </div>
                </form>

                <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="flex-1 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                    >
                        Add User
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddUserModal;
