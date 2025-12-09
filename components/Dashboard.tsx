import React from 'react';
import { Client, Segment } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, AlertCircle, Award } from 'lucide-react';

interface DashboardProps {
  clients: Client[];
}

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'];

const Dashboard: React.FC<DashboardProps> = ({ clients }) => {
  
  // Quick Stats
  const totalClients = clients.length;
  const vipClients = clients.filter(c => c.segment === Segment.VIP).length;
  const atRiskClients = clients.filter(c => c.segment === Segment.AT_RISK || c.segment === Segment.INACTIVE).length;
  const totalRevenue = clients.reduce((acc, c) => acc + c.totalSpent, 0);

  // Data for Pie Chart (Segments)
  const segmentData = [
    { name: 'VIP', value: clients.filter(c => c.segment === Segment.VIP).length },
    { name: 'Ativo', value: clients.filter(c => c.segment === Segment.ACTIVE).length },
    { name: 'Novo', value: clients.filter(c => c.segment === Segment.NEW).length },
    { name: 'Risco', value: clients.filter(c => c.segment === Segment.AT_RISK).length },
    { name: 'Inativo', value: clients.filter(c => c.segment === Segment.INACTIVE).length },
  ].filter(d => d.value > 0);

  // Data for Bar Chart (Revenue by Segment)
  const revenueData = [
    { name: 'VIP', value: clients.filter(c => c.segment === Segment.VIP).reduce((a, b) => a + b.totalSpent, 0) },
    { name: 'Ativo', value: clients.filter(c => c.segment === Segment.ACTIVE).reduce((a, b) => a + b.totalSpent, 0) },
    { name: 'Outros', value: clients.filter(c => c.segment !== Segment.VIP && c.segment !== Segment.ACTIVE).reduce((a, b) => a + b.totalSpent, 0) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">Painel de Relacionamento</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-indigo-100 rounded-lg text-indigo-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Clientes</p>
            <p className="text-2xl font-bold text-gray-800">{totalClients}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Clientes VIP</p>
            <p className="text-2xl font-bold text-gray-800">{vipClients}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-red-100 rounded-lg text-red-600">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Em Risco</p>
            <p className="text-2xl font-bold text-gray-800">{atRiskClients}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Receita Total</p>
            <p className="text-2xl font-bold text-gray-800">R$ {totalRevenue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Segment Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Distribuição da Base</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Segment */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Receita por Segmento</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                <Tooltip formatter={(value) => `R$ ${value}`} />
                <Bar dataKey="value" fill="#4F46E5" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Quick Actions / Suggestions */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold mb-2">Dica do Dia (IA)</h3>
            <p className="text-indigo-100 max-w-2xl">
              Você tem {atRiskClients} clientes no grupo "Em Risco". Enviar uma oferta de "Frete Grátis" hoje pode recuperar cerca de 15% dessa receita perdida.
            </p>
          </div>
          <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold shadow hover:bg-indigo-50 transition">
            Ver Clientes em Risco
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;