import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../api/adminApi';
import client from '../api/client';
import LeadsTable from '../components/Admin/LeadsTable';
import ConfigForm from '../components/Admin/ConfigForm';
import ModuleForm from '../components/Admin/ModuleForm';
import InvertersManager from '../components/Admin/InvertersManager';
import CitiesManager from '../components/Admin/CitiesManager';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('leads');
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const userData = await adminApi.getMe();
      setUser(userData);
    } catch (error) {
      console.error('Auth check failed:', error);
      navigate('/admin/login');
    }
  };

  const handleLogout = () => {
    client.setToken(null);
    navigate('/admin/login');
  };

  const tabs = [
    { id: 'leads', label: 'Leads' },
    { id: 'config', label: 'Configurações' },
    { id: 'module', label: 'Módulo' },
    { id: 'inverters', label: 'Inversores' },
    { id: 'cities', label: 'Cidades' },
  ];

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Painel Administrativo</h1>
            <p className="text-sm text-gray-600">Bem-vindo, {user.username}</p>
          </div>
          <div className="flex gap-4">
            <a
              href="/"
              target="_blank"
              className="text-solar-600 hover:text-solar-700 font-medium"
            >
              Ver Landing Page →
            </a>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-solar-500 text-solar-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'leads' && <LeadsTable />}
        {activeTab === 'config' && <ConfigForm />}
        {activeTab === 'module' && <ModuleForm />}
        {activeTab === 'inverters' && <InvertersManager />}
        {activeTab === 'cities' && <CitiesManager />}
      </main>
    </div>
  );
}
