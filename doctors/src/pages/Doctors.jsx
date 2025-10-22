import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import DataTable from '../components/DataTable';
import { doctors as initialDoctors } from '../data/doctorsData';
import { useAuth } from '../contexts/AuthContext';

const Doctors = () => {
  const [data, setData] = useState(initialDoctors);
  const { user, hasAccess } = useAuth();

  if (!hasAccess('doctors')) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = user?.isAdmin === true;

  const columns = Object.keys(initialDoctors[0] || {}).map(key => ({
    key,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    type: typeof initialDoctors[0][key] === 'number' ? 'number' : 'text'
  }));

  const handleAdd = (newData) => {
    setData([...data, { ...newData, id: data.length + 1 }]);
  };

  const handleEdit = (updatedData) => {
    setData(data.map(item => item.id === updatedData.id ? updatedData : item));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  return (
    <DataTable
      title="Doctors"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      canAdd={isAdmin}
      canEdit={isAdmin}
      canDelete={isAdmin}
    />
  );
};

export default Doctors;
