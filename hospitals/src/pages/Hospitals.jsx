import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import DataTable from '../components/DataTable';
import { hospitals as initialHospitals } from '../data/hospitalsData';
import { useAuth } from '../contexts/AuthContext';

const Hospitals = () => {
  const [data, setData] = useState(initialHospitals);
  const { user, hasAccess } = useAuth();

  if (!hasAccess('hospitals')) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = user?.isAdmin === true;

  const columns = Object.keys(initialHospitals[0] || {}).map(key => ({
    key,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    type: typeof initialHospitals[0][key] === 'number' ? 'number' : 'text'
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
      title="Hospitals"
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

export default Hospitals;
