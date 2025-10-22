import { useState, useEffect } from 'react';
import { X, User, Mail, Lock, Building2, Shield, Search } from 'lucide-react';
// All data now comes from backend API
const medicineProviders = [];
import { UserRole } from '../constants/userRoles';

const AddUserModal = ({ isOpen, onClose, onAddUser }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: UserRole.TEAM,
        status: 'Active',
        selectedPharmacies: []
    });
    const [errors, setErrors] = useState({});
    const [pharmacySearch, setPharmacySearch] = useState('');
    const [showAllPharmacies, setShowAllPharmacies] = useState(false);

    // Reset "Show More" state when search term changes
    useEffect(() => {
        setShowAllPharmacies(false);
    }, [pharmacySearch]);

    if (!isOpen) return null;

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formData.selectedPharmacies.length === 0) {
            newErrors.pharmacies = 'Select at least one pharmacy';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Create pharmacy permissions object
            const pharmacyPermissions = {};
            formData.selectedPharmacies.forEach(pharmacyId => {
                pharmacyPermissions[pharmacyId] = {
                    overview: { view: true, create: false, edit: false, delete: false },
                    employees: { view: true, create: false, edit: false, delete: false },
                    inventory: { view: true, create: false, edit: false, delete: false },
                    prescriptions: { view: true, create: false, edit: false, delete: false },
                    deliveries: { view: true, create: false, edit: false, delete: false },
                    payments: { view: true, create: false, edit: false, delete: false },
                    communications: { view: true, create: false, edit: false, delete: false }
                };
            });

            const newUser = {
                id: Date.now(),
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                isAdmin: formData.role === UserRole.ADMIN || formData.role === UserRole.SUPER_ADMIN,
                status: formData.status,
                lastActive: new Date().toISOString().split('T')[0],
                pharmacyPermissions
            };

            onAddUser(newUser);
            handleClose();
        }
    };

    const handleClose = () => {
        setFormData({
            name: '',
            email: '',
            password: '',
            role: UserRole.TEAM,
            status: 'Active',
            selectedPharmacies: []
        });
        setErrors({});
        setPharmacySearch('');
        setShowAllPharmacies(false);
        onClose();
    };

    const togglePharmacy = (pharmacyId) => {
        setFormData(prev => ({
            ...prev,
            selectedPharmacies: prev.selectedPharmacies.includes(pharmacyId)
                ? prev.selectedPharmacies.filter(id => id !== pharmacyId)
                : [...prev.selectedPharmacies, pharmacyId]
        }));
    };

    // Filter pharmacies based on search term
    const allFilteredPharmacies = pharmacySearch.trim()
        ? medicineProviders.filter(pharmacy =>
            pharmacy.name.toLowerCase().includes(pharmacySearch.toLowerCase()) ||
            pharmacy.address.toLowerCase().includes(pharmacySearch.toLowerCase())
        )
        : medicineProviders;

    // Limit display to 5 pharmacies unless "Show More" is clicked
    const filteredPharmacies = showAllPharmacies
        ? allFilteredPharmacies
        : allFilteredPharmacies.slice(0, 5);

    const hasMorePharmacies = allFilteredPharmacies.length > 5;

    const getSelectedPharmacyNames = () => {
        return formData.selectedPharmacies
            .map(id => {
                const pharmacy = medicineProviders.find(p => p.id === id);
                return pharmacy ? pharmacy.name : null;
            })
            .filter(Boolean)
            .join(', ');
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">Add New User</h2>
                                <p className="text-purple-100 text-sm mt-1">Create a new user account with pharmacy access</p>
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Name */}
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

                    {/* Email */}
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

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Lock className="w-4 h-4 text-violet-600" />
                                Password *
                            </div>
                        </label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.password ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Minimum 6 characters"
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-violet-600" />
                                User Role *
                            </div>
                        </label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                        >
                            <option value={UserRole.TEAM}>Team Member</option>
                            <option value={UserRole.ADMIN}>Admin</option>
                        </select>
                        <p className="text-gray-500 text-sm mt-1">
                            {formData.role === UserRole.ADMIN
                                ? 'Full access including user management'
                                : 'Limited access to assigned modules'}
                        </p>
                    </div>

                    {/* Pharmacy Selection */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-violet-600" />
                                Assign Pharmacies *
                            </div>
                        </label>

                        {/* Search Input */}
                        <div className="relative mb-3">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={pharmacySearch}
                                onChange={(e) => setPharmacySearch(e.target.value)}
                                placeholder="Search pharmacies by name or address..."
                                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                            />
                        </div>

                        {/* Pharmacy List */}
                        <div className={`border-2 rounded-lg ${errors.pharmacies ? 'border-red-500' : 'border-gray-300'
                            }`}>
                            <div className="p-4 max-h-60 overflow-y-auto">
                                {filteredPharmacies.length > 0 ? (
                                    filteredPharmacies.map(pharmacy => (
                                        <label
                                            key={pharmacy.id}
                                            className="flex items-start gap-3 p-3 hover:bg-violet-50 rounded-lg cursor-pointer transition-colors group"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.selectedPharmacies.includes(pharmacy.id)}
                                                onChange={() => togglePharmacy(pharmacy.id)}
                                                className="w-5 h-5 text-violet-600 rounded border-2 border-gray-300 focus:ring-2 focus:ring-violet-500 mt-0.5"
                                            />
                                            <div className="flex-1">
                                                <div className="font-medium text-gray-900 group-hover:text-violet-700 transition-colors">
                                                    {pharmacy.name}
                                                </div>
                                                <div className="text-sm text-gray-500 mt-0.5">{pharmacy.address}</div>
                                            </div>
                                        </label>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        <Building2 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p className="font-medium">No pharmacies found</p>
                                        <p className="text-sm mt-1">Try adjusting your search terms</p>
                                    </div>
                                )}
                            </div>

                            {/* Show More/Less Button */}
                            {hasMorePharmacies && filteredPharmacies.length > 0 && (
                                <div className="border-t border-gray-200 p-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowAllPharmacies(!showAllPharmacies)}
                                        className="w-full py-2 text-sm font-medium text-violet-600 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition-colors"
                                    >
                                        {showAllPharmacies
                                            ? `Show Less`
                                            : `Show More (${allFilteredPharmacies.length - 5} more)`
                                        }
                                    </button>
                                </div>
                            )}
                        </div>

                        {errors.pharmacies && <p className="text-red-500 text-sm mt-2">{errors.pharmacies}</p>}

                        {/* Selection Summary */}
                        <div className="mt-3 p-3 bg-violet-50 rounded-lg border border-violet-200">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-violet-900">
                                    Selected: {formData.selectedPharmacies.length} {formData.selectedPharmacies.length === 1 ? 'pharmacy' : 'pharmacies'}
                                </span>
                                {formData.selectedPharmacies.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, selectedPharmacies: [] })}
                                        className="text-xs text-violet-700 hover:text-violet-900 font-medium transition-colors"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>
                            {formData.selectedPharmacies.length > 0 && (
                                <p className="text-xs text-violet-700 mt-2 line-clamp-2">
                                    {getSelectedPharmacyNames()}
                                </p>
                            )}
                        </div>

                        <p className="text-gray-500 text-xs mt-2 italic">
                            💡 Showing {filteredPharmacies.length} of {allFilteredPharmacies.length} pharmacies.
                            {!pharmacySearch && ' Use search to find specific pharmacies.'}
                            {pharmacySearch && hasMorePharmacies && !showAllPharmacies && ' Click "Show More" to see all results.'}
                        </p>
                    </div>
                </form>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex gap-3">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-semibold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg"
                    >
                        Create User
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddUserModal;
