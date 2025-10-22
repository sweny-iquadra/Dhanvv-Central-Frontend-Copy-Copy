import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, User, Shield } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const success = login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center p-4 relative overflow-hidden pattern-elegant">
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 right-20 w-24 h-24 bg-violet-400/20 rounded-full blur-2xl"></div>
      
      <div className="glass-effect rounded-3xl w-full max-w-md p-8 md:p-10 relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl mb-4 shadow-2xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent mb-2">
            Patients Management
          </h1>
          <p className="text-gray-600 font-medium">Healthcare Administration Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-500 w-5 h-5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-modern pl-12"
                placeholder="Enter your username"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-500 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-modern pl-12"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-300 text-red-800 p-4 rounded-xl text-sm font-semibold">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full text-base"
          >
            Sign In to Patients Portal
          </button>
        </form>

        <div className="mt-8 p-5 bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl border-2 border-violet-200">
          <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Demo Credentials</p>
          <div className="grid grid-cols-1 gap-2 text-xs text-gray-700">
            <div className="flex justify-between p-2 bg-white rounded-lg border border-violet-100">
              <span className="font-semibold">Super Admin:</span>
              <code className="text-violet-700 font-bold">superadmin / admin123</code>
            </div>
            <div className="flex justify-between p-2 bg-white rounded-lg border border-violet-100">
              <span className="font-semibold">Patient Admin:</span>
              <code className="text-violet-700 font-bold">patientadmin / admin123</code>
            </div>
            <div className="flex justify-between p-2 bg-white rounded-lg border border-violet-100">
              <span className="font-semibold">Patient User:</span>
              <code className="text-violet-700 font-bold">patientuser / admin123</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
