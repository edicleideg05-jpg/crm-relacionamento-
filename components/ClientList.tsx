import React, { useState } from 'react';
import { Client, Segment, Mood } from '../types';
import { Search, Filter, ChevronRight, Circle } from 'lucide-react';

interface ClientListProps {
  clients: Client[];
  onSelectClient: (client: Client) => void;
}

const ClientList: React.FC<ClientListProps> = ({ clients, onSelectClient }) => {
  const [filterSegment, setFilterSegment] = useState<Segment | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(client => {
    const matchesSegment = filterSegment === 'ALL' || client.segment === filterSegment;
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          client.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSegment && matchesSearch;
  });

  const getSegmentColor = (segment: Segment) => {
    switch (segment) {
      case Segment.VIP: return 'text-emerald-600 bg-emerald-50';
      case Segment.ACTIVE: return 'text-blue-600 bg-blue-50';
      case Segment.NEW: return 'text-indigo-600 bg-indigo-50';
      case Segment.AT_RISK: return 'text-orange-600 bg-orange-50';
      case Segment.INACTIVE: return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getMoodEmoji = (mood: Mood) => {
    switch (mood) {
      case Mood.HAPPY: return '😄';
      case Mood.NEUTRAL: return '😐';
      case Mood.UNHAPPY: return '😡';
      default: return '😐';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Sua Carteira de Clientes</h2>
        
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="Buscar nome, email..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select 
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            value={filterSegment}
            onChange={(e) => setFilterSegment(e.target.value as Segment | 'ALL')}
          >
            <option value="ALL">Todos os Segmentos</option>
            {Object.values(Segment).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Segmento</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Humor</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Total Gasto</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Última Compra</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredClients.map(client => (
              <tr 
                key={client.id} 
                className="hover:bg-gray-50 transition cursor-pointer"
                onClick={() => onSelectClient(client)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full object-cover" src={client.avatar} alt="" />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{client.name}</div>
                      <div className="text-sm text-gray-500">{client.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSegmentColor(client.segment)}`}>
                    {client.segment}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                  <span className="text-lg" title={client.mood}>{getMoodEmoji(client.mood)}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden md:table-cell">
                  R$ {client.totalSpent.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                  {new Date(client.lastPurchaseDate).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 flex items-center">
                    Ver 360º <ChevronRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredClients.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            Nenhum cliente encontrado com os filtros atuais.
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientList;