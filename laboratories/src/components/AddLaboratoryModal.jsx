import { useState, useEffect } from 'react';
import { X, Building2, MapPin, Phone, Mail, Clock, Award, Calendar } from 'lucide-react';

const AddLaboratoryModal = ({ isOpen, onClose, onAddLaboratory, editLaboratory = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        email: '',
        operatingHours: '',
        status: 'Active',
        established: '',
        servicesOffered: '',
        certifications: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editLaboratory) {
            setFormData({
                name: editLaboratory.name || '',
                address: editLaboratory.address || '',
                phone: editLaboratory.phone || '',
                email: editLaboratory.email || '',
                operatingHours: editLaboratory.operatingHours || '',
                status: editLaboratory.status || 'Active',
                established: editLaboratory.established || '',
                servicesOffered: Array.isArray(editLaboratory.servicesOffered)
                    ? editLaboratory.servicesOffered.join(', ')
                    : '',
                certifications: Array.isArray(editLaboratory.certifications)
                    ? editLaboratory.certifications.join(', ')
                    : ''
            });
        } else {
            setFormData({
                name: '',
                address: '',
                phone: '',
                email: '',
                operatingHours: '',
                status: 'Active',
                established: '',
                servicesOffered: '',
                certifications: ''
            });
        }
        setErrors({});
    }, [editLaboratory, isOpen]);

    if (!isOpen) return null;

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Laboratory name is required';
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{3}-\d{3}-\d{4}$/.test(formData.phone)) {
            newErrors.phone = 'Phone format should be XXX-XXX-XXXX';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.operatingHours.trim()) {
            newErrors.operatingHours = 'Operating hours are required';
        }

        if (!formData.established.trim()) {
            newErrors.established = 'Establishment year is required';
        } else if (!/^\d{4}$/.test(formData.established)) {
            newErrors.established = 'Year should be 4 digits (e.g., 2020)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const servicesArray = formData.servicesOffered
                .split(',')
                .map(s => s.trim())
                .filter(s => s.length > 0);

            const certificationsArray = formData.certifications
                .split(',')
                .map(c => c.trim())
                .filter(c => c.length > 0);

            const laboratoryData = {
                id: editLaboratory?.id || Date.now(),
                name: formData.name.trim(),
                address: formData.address.trim(),
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                operatingHours: formData.operatingHours.trim(),
                status: formData.status,
                established: formData.established.trim(),
                servicesOffered: servicesArray,
                certifications: certificationsArray
            };

            onAddLaboratory(laboratoryData);
            onClose();
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">
                            {editLaboratory ? 'Edit Laboratory' : 'Add New Laboratory'}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Building2 className="w-4 h-4 inline mr-1" />
                                Laboratory Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.name ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="Enter laboratory name"
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                Address *
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.address ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="Enter full address"
                            />
                            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Phone className="w-4 h-4 inline mr-1" />
                                Phone Number *
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.phone ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="XXX-XXX-XXXX"
                            />
                            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Mail className="w-4 h-4 inline mr-1" />
                                Email *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.email ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="email@example.com"
                            />
                            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Clock className="w-4 h-4 inline mr-1" />
                                Operating Hours *
                            </label>
                            <input
                                type="text"
                                name="operatingHours"
                                value={formData.operatingHours}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.operatingHours ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="e.g., Mon-Fri: 8:00 AM - 6:00 PM"
                            />
                            {errors.operatingHours && <p className="mt-1 text-sm text-red-600">{errors.operatingHours}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Calendar className="w-4 h-4 inline mr-1" />
                                Established Year *
                            </label>
                            <input
                                type="text"
                                name="established"
                                value={formData.established}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all ${errors.established ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                placeholder="2020"
                            />
                            {errors.established && <p className="mt-1 text-sm text-red-600">{errors.established}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Services Offered
                            </label>
                            <input
                                type="text"
                                name="servicesOffered"
                                value={formData.servicesOffered}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
                                placeholder="Comma-separated (e.g., Blood Tests, X-Ray, Ultrasound)"
                            />
                            <p className="mt-1 text-xs text-gray-500">Separate multiple services with commas</p>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                <Award className="w-4 h-4 inline mr-1" />
                                Certifications
                            </label>
                            <input
                                type="text"
                                name="certifications"
                                value={formData.certifications}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
                                placeholder="Comma-separated (e.g., CAP, CLIA, ISO 15189)"
                            />
                            <p className="mt-1 text-xs text-gray-500">Separate multiple certifications with commas</p>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-semibold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg"
                        >
                            {editLaboratory ? 'Update Laboratory' : 'Create Laboratory'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddLaboratoryModal;
