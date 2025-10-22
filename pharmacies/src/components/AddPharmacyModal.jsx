import { useState, useEffect } from 'react';
import { X, Building2, MapPin, Phone, Mail, Clock } from 'lucide-react';

const AddPharmacyModal = ({ isOpen, onClose, onAddPharmacy, editPharmacy = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        email: '',
        openHours: '',
        status: 'Active',
        totalEmployees: 0,
        monthlyRevenue: 0
    });
    const [errors, setErrors] = useState({});

    // Sync form data with editPharmacy prop
    useEffect(() => {
        if (editPharmacy) {
            setFormData({
                name: editPharmacy.name || '',
                address: editPharmacy.address || '',
                phone: editPharmacy.phone || '',
                email: editPharmacy.email || '',
                openHours: editPharmacy.openHours || '',
                status: editPharmacy.status || 'Active',
                totalEmployees: editPharmacy.totalEmployees || 0,
                monthlyRevenue: editPharmacy.monthlyRevenue || 0
            });
        } else {
            // Reset to default when not editing
            setFormData({
                name: '',
                address: '',
                phone: '',
                email: '',
                openHours: '',
                status: 'Active',
                totalEmployees: 0,
                monthlyRevenue: 0
            });
        }
        setErrors({});
    }, [editPharmacy, isOpen]);

    if (!isOpen) return null;

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Pharmacy name is required';
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{3}-\d{4}$/.test(formData.phone)) {
            newErrors.phone = 'Phone format should be XXX-XXXX';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.openHours.trim()) {
            newErrors.openHours = 'Operating hours are required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const pharmacyData = {
                id: editPharmacy?.id || Date.now(),
                ...formData,
                totalEmployees: parseInt(formData.totalEmployees) || 0,
                monthlyRevenue: parseFloat(formData.monthlyRevenue) || 0,
                registrationDate: editPharmacy?.registrationDate || new Date().toISOString().split('T')[0]
            };

            onAddPharmacy(pharmacyData);
            handleClose();
        }
    };

    const handleClose = () => {
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">{editPharmacy ? 'Edit Pharmacy' : 'Add New Pharmacy'}</h2>
                                <p className="text-purple-100 text-sm mt-1">
                                    {editPharmacy ? 'Update pharmacy information' : 'Register a new pharmacy in the system'}
                                </p>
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
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-violet-600" />
                                Pharmacy Name *
                            </div>
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter pharmacy name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-violet-600" />
                                Address *
                            </div>
                        </label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.address ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="123 Main Street, City, State"
                        />
                        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                    </div>

                    {/* Phone and Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-violet-600" />
                                    Phone Number *
                                </div>
                            </label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="555-0100"
                            />
                            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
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
                                placeholder="pharmacy@example.com"
                            />
                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>
                    </div>

                    {/* Operating Hours */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-violet-600" />
                                Operating Hours *
                            </div>
                        </label>
                        <input
                            type="text"
                            value={formData.openHours}
                            onChange={(e) => setFormData({ ...formData, openHours: e.target.value })}
                            className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors ${errors.openHours ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="e.g., 8 AM - 10 PM or 24/7"
                        />
                        {errors.openHours && <p className="text-red-500 text-sm mt-1">{errors.openHours}</p>}
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Status
                        </label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Optional Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Total Employees (Optional)
                            </label>
                            <input
                                type="number"
                                value={formData.totalEmployees}
                                onChange={(e) => setFormData({ ...formData, totalEmployees: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                                placeholder="0"
                                min="0"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Monthly Revenue (Optional)
                            </label>
                            <input
                                type="number"
                                value={formData.monthlyRevenue}
                                onChange={(e) => setFormData({ ...formData, monthlyRevenue: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                                placeholder="0"
                                min="0"
                                step="0.01"
                            />
                        </div>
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
                        {editPharmacy ? 'Update Pharmacy' : 'Create Pharmacy'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddPharmacyModal;
