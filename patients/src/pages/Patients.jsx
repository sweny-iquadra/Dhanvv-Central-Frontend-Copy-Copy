import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import DataTable from '../components/DataTable';
import { patients as initialPatients } from '../data/patientsData';
import { useAuth } from '../contexts/AuthContext';

const Patients = () => {
  const [patients, setPatients] = useState(initialPatients);
  const { user, hasAccess } = useAuth();

  if (!hasAccess('patients')) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = user?.isAdmin === true;

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age', type: 'number' },
    { key: 'gender', label: 'Gender' },
    { key: 'contact', label: 'Contact' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'address', label: 'Address', fullWidth: true }
  ];

  const handleAdd = (data) => {
    const newPatient = { ...data, id: patients.length + 1 };
    setPatients([...patients, newPatient]);
  };

  const handleEdit = (data) => {
    setPatients(patients.map(p => p.id === data.id ? data : p));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      setPatients(patients.filter(p => p.id !== id));
    }
  };

  return (
    <DataTable
      title="Patients"
      columns={columns}
      data={patients}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      canAdd={isAdmin}
      canEdit={isAdmin}
      canDelete={isAdmin}
    />
  );
};

export default Patients;
