import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { TestTube, Plus, Edit2, Trash2, DollarSign, Clock, Search } from 'lucide-react';
import { labTests as initialLabTests } from '../data/labData';

const LabTests = () => {
    const { user } = useAuth();
    const toast = useToast();
    const { selectedLab } = useLabSelection();

    const [labTests, setLabTests] = useState(() => {
        const saved = localStorage.getItem('labTests');
        return saved ? JSON.parse(saved) : initialLabTests;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTest, setEditingTest] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        turnaroundTime: '',
        description: ''
    });

    const isAdmin = user?.isAdmin;

    useEffect(() => {
        localStorage.setItem('labTests', JSON.stringify(labTests));
    }, [labTests]);

    const categories = [...new Set(labTests.map(test => test.category))];

    const filteredTests = useMemo(() => {
        let filtered = labTests;

        if (categoryFilter !== 'ALL') {
            filtered = filtered.filter(test => test.category === categoryFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(test =>
                test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                test.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }, [labTests, categoryFilter, searchTerm]);

    const handleOpenModal = (test = null) => {
        if (!isAdmin) {
            toast.error('Access denied. Admin privileges required.');
            return;
        }

        if (test) {
            setEditingTest(test);
            setFormData(test);
        } else {
            setEditingTest(null);
            setFormData({
                name: '',
                category: '',
                price: '',
                turnaroundTime: '',
                description: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTest(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!isAdmin) {
            toast.error('Access denied. Admin privileges required.');
            return;
        }

        if (editingTest) {
            setLabTests(labTests.map(test =>
                test.id === editingTest.id ? { ...formData, id: editingTest.id, price: parseFloat(formData.price) } : test
            ));
            toast.success('Lab test updated successfully');
        } else {
            const newTest = {
                ...formData,
                id: Math.max(...labTests.map(t => t.id), 0) + 1,
                price: parseFloat(formData.price)
            };
            setLabTests([...labTests, newTest]);
            toast.success('Lab test added successfully');
        }
        handleCloseModal();
    };

    const handleDelete = (test) => {
        if (!isAdmin) {
            toast.error('Access denied. Admin privileges required.');
            return;
        }

        if (window.confirm(`Are you sure you want to delete ${test.name}?`)) {
            setLabTests(labTests.filter(t => t.id !== test.id));
            toast.success('Lab test deleted successfully');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <TestTube className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Lab Tests Catalog</h1>
                        <p className="text-gray-600">Manage available laboratory tests</p>
                    </div>
                </div>
                {isAdmin && (
                    <button
                        onClick={() => handleOpenModal()}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add Test
                    </button>
                )}
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search tests..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-modern pl-10"
                        />
                    </div>
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="input-modern"
                    >
                        <option value="ALL">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50 border-b-2 border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Test Name</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Description</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Price</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Turnaround</th>
                                {isAdmin && <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredTests.map(test => (
                                <tr key={test.id} className="hover:bg-violet-50/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-violet-100 rounded-lg">
                                                <TestTube className="w-5 h-5 text-violet-600" />
                                            </div>
                                            <div className="font-bold text-gray-900">{test.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                                            {test.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-600 max-w-md line-clamp-2">{test.description}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <DollarSign className="w-4 h-4 text-violet-600" />
                                            <span className="font-bold text-violet-600">${test.price}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-violet-600" />
                                            <span className="font-semibold text-gray-900">{test.turnaroundTime}</span>
                                        </div>
                                    </td>
                                    {isAdmin && (
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleOpenModal(test)}
                                                    className="p-2 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(test)}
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
                {filteredTests.length === 0 && (
                    <div className="text-center py-12">
                        <TestTube className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-semibold">No lab tests found</p>
                    </div>
                )}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {editingTest ? 'Edit Lab Test' : 'Add Lab Test'}
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Test Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-modern"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="input-modern"
                                    placeholder="e.g., Hematology"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="input-modern"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Turnaround Time</label>
                                    <input
                                        type="text"
                                        value={formData.turnaroundTime}
                                        onChange={(e) => setFormData({ ...formData, turnaroundTime: e.target.value })}
                                        className="input-modern"
                                        placeholder="e.g., 24 hours"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="input-modern"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={handleCloseModal} className="btn-secondary flex-1">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary flex-1">
                                    {editingTest ? 'Update' : 'Add'} Test
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LabTests;
