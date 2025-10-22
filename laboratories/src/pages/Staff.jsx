import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { Users, Plus, Edit2, Trash2, Phone, Mail, Search, UserCheck } from 'lucide-react';
import { staff as initialStaff, laboratories } from '../data/labData';

const Staff = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const { selectedLab } = useLabSelection();

    const [staff, setStaff] = useState(() => {
        const saved = localStorage.getItem('labStaff');
        return saved ? JSON.parse(saved) : initialStaff;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        phone: '',
        email: '',
        status: 'Active',
        specialization: ''
    });

    const isAdmin = user?.isAdmin;

    useEffect(() => {
        localStorage.setItem('labStaff', JSON.stringify(staff));
    }, [staff]);

    const filteredStaff = useMemo(() => {
        let filtered = staff;

        if (selectedLab) {
            filtered = filtered.filter(member => member.labId === selectedLab.id);
        }

        if (!isAdmin && user?.labPermissions) {
            const accessibleLabIds = Object.keys(user.labPermissions).map(Number);
            filtered = filtered.filter(member => accessibleLabIds.includes(member.labId));
        }

        if (roleFilter !== 'ALL') {
            filtered = filtered.filter(member => member.role === roleFilter);
        }

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(member => member.status === statusFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(member =>
                member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                member.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }, [staff, selectedLab, roleFilter, statusFilter, searchTerm, user, isAdmin]);

    const handleOpenModal = (member = null) => {
        if (!isAdmin) {
            showToast('Access denied. Admin privileges required.', 'error');
            return;
        }

        if (member) {
            setEditingStaff(member);
            setFormData(member);
        } else {
            setEditingStaff(null);
            setFormData({
                name: '',
                role: '',
                phone: '',
                email: '',
                status: 'Active',
                specialization: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingStaff(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!isAdmin) {
            showToast('Access denied. Admin privileges required.', 'error');
            return;
        }

        if (!selectedLab) {
            showToast('Please select a laboratory first', 'error');
            return;
        }

        if (editingStaff) {
            setStaff(staff.map(member =>
                member.id === editingStaff.id ? { ...formData, id: editingStaff.id, labId: editingStaff.labId } : member
            ));
            showToast('Staff member updated successfully', 'success');
        } else {
            const newMember = {
                ...formData,
                id: Math.max(...staff.map(s => s.id), 0) + 1,
                labId: selectedLab.id
            };
            setStaff([...staff, newMember]);
            showToast('Staff member added successfully', 'success');
        }
        handleCloseModal();
    };

    const handleDelete = (member) => {
        if (!isAdmin) {
            showToast('Access denied. Admin privileges required.', 'error');
            return;
        }

        if (window.confirm(`Are you sure you want to delete ${member.name}?`)) {
            setStaff(staff.filter(s => s.id !== member.id));
            showToast('Staff member deleted successfully', 'success');
        }
    };

    if (!selectedLab) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
                        <p className="text-gray-600">Manage laboratory staff</p>
                    </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8 text-center">
                    <Users className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Laboratory Selected</h3>
                    <p className="text-gray-600">Please select a laboratory from the Dashboard</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
                        <p className="text-gray-600">{selectedLab.name}</p>
                    </div>
                </div>
                {isAdmin && (
                    <button
                        onClick={() => handleOpenModal()}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add Staff
                    </button>
                )}
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search staff..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-modern pl-10"
                        />
                    </div>
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="input-modern"
                    >
                        <option value="ALL">All Roles</option>
                        <option value="Lab Technician">Lab Technician</option>
                        <option value="Phlebotomist">Phlebotomist</option>
                        <option value="Lab Manager">Lab Manager</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="input-modern"
                    >
                        <option value="ALL">All Status</option>
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Offline">Offline</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Staff Member</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Specialization</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                                {isAdmin && <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredStaff.map(member => (
                                <tr key={member.id} className="hover:bg-violet-50/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-violet-100 rounded-lg">
                                                <UserCheck className="w-5 h-5 text-violet-600" />
                                            </div>
                                            <div className="font-bold text-gray-900">{member.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-semibold text-violet-600">{member.role}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-sm text-gray-900">
                                                <Phone className="w-4 h-4 text-violet-600" />
                                                <span>{member.phone}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Mail className="w-4 h-4 text-violet-600" />
                                                <span className="truncate">{member.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{member.specialization || '-'}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${member.status === 'Active' || member.status === 'Online' ? 'bg-green-100 text-green-800' :
                                                member.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'
                                            }`}>
                                            {member.status}
                                        </span>
                                    </td>
                                    {isAdmin && (
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleOpenModal(member)}
                                                    className="p-2 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(member)}
                                                    className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                                    title="Delete"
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
                {filteredStaff.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No staff members found</p>
                    </div>
                )}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-modern"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                                    <select
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        className="input-modern"
                                        required
                                    >
                                        <option value="">Select Role</option>
                                        <option value="Lab Technician">Lab Technician</option>
                                        <option value="Phlebotomist">Phlebotomist</option>
                                        <option value="Lab Manager">Lab Manager</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="input-modern"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="On Leave">On Leave</option>
                                        <option value="Offline">Offline</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Specialization</label>
                                <input
                                    type="text"
                                    value={formData.specialization}
                                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                                    className="input-modern"
                                    placeholder="e.g., Hematology"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="input-modern"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="input-modern"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={handleCloseModal} className="btn-secondary flex-1">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary flex-1">
                                    {editingStaff ? 'Update' : 'Add'} Staff
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Staff;
