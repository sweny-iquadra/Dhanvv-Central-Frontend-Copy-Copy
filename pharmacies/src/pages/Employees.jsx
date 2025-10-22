import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import { Users, Mail, Phone, Calendar, Edit, Trash2, Briefcase } from 'lucide-react';
// All data now comes from backend API
const initialEmployees = [];
import { UserRole } from '../constants/userRoles';

const Employees = () => {
    const { hasAccess, user } = useAuth();
    const { selectedPharmacy } = usePharmacySelection();
    const [employees, setEmployees] = useState(initialEmployees);
    const isFullAdmin = user?.isAdmin === true || user?.role === UserRole.SUPER_ADMIN;

    if (!hasAccess('pharmacy')) {
        return <Navigate to="/dashboard" replace />;
    }

    if (!selectedPharmacy) {
        return <Navigate to="/" replace />;
    }

    const filteredEmployees = useMemo(() => {
        return employees.filter(emp => emp.providerId === selectedPharmacy.id);
    }, [employees, selectedPharmacy]);

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to remove this employee?')) return;
        setEmployees(employees.filter(e => e.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                        Employees
                    </h1>
                    <p className="text-gray-600 mt-1">Manage pharmacy staff and personnel</p>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-lg p-5 border border-violet-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm font-medium">Total Staff</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{filteredEmployees.length}</p>
                        </div>
                        <div className="p-3 bg-violet-50 rounded-lg">
                            <Users className="w-6 h-6 text-violet-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-5 border border-blue-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm font-medium">Pharmacists</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">
                                {filteredEmployees.filter(e => e.role.toLowerCase().includes('pharmacist')).length}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                            <Briefcase className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-5 border border-emerald-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm font-medium">Active</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">
                                {filteredEmployees.filter(e => e.status === 'Active').length}
                            </p>
                        </div>
                        <div className="p-3 bg-emerald-50 rounded-lg">
                            <Users className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-5 border border-amber-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm font-medium">Departments</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">
                                {new Set(filteredEmployees.map(e => e.department)).size}
                            </p>
                        </div>
                        <div className="p-3 bg-amber-50 rounded-lg">
                            <Briefcase className="w-6 h-6 text-amber-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Employees Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-violet-50 to-purple-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Department</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Shift</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Join Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-violet-900 uppercase tracking-wider">Status</th>
                                {isFullAdmin && (
                                    <th className="px-6 py-4 text-right text-xs font-bold text-violet-900 uppercase tracking-wider">Actions</th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredEmployees.map(employee => (
                                <tr key={employee.id} className="hover:bg-violet-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                                            <div className="flex items-center text-sm text-gray-500 mt-1">
                                                <Mail className="w-3 h-3 mr-1" />
                                                {employee.email}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{employee.role}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{employee.department}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Phone className="w-3 h-3 mr-1" />
                                            {employee.phone}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
                                            {employee.shift}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            {employee.joinDate}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${employee.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {employee.status}
                                        </span>
                                    </td>
                                    {isFullAdmin && (
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button className="text-violet-600 hover:text-violet-800 transition-colors p-2 hover:bg-violet-50 rounded-lg">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(employee.id)}
                                                className="text-red-600 hover:text-red-800 transition-colors p-2 hover:bg-red-50 rounded-lg"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredEmployees.length === 0 && (
                    <div className="p-12 text-center">
                        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No employees found for this pharmacy</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Employees;
