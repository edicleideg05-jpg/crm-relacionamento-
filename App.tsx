import React, { useState } from 'react';
import { ViewState, Client } from './types';
import { MOCK_CLIENTS } from './services/mockData';
import Dashboard from './components/Dashboard';
import ClientList from './components/ClientList';
import Client360 from './components/Client360';
import Reminders from './components/Reminders';
import { LayoutDashboard, Users, Bell, LogOut, Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
  };

  const handleBackToClientList = () => {
    setSelectedClient(null);
    setCurrentView('CLIENTS');
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    setSelectedClient(null);
    setIsSidebarOpen(false); // Close sidebar on mobile nav
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">R</div>
            <span className="text-xl font-bold text-gray-800">RelacionaCRM</span>
            <button className="ml-auto lg:hidden" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} className="text-gray-500"/>
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 p-4 space-y-1">
            <button
              onClick={() => handleNavigate('DASHBOARD')}
              className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${currentView === 'DASHBOARD' && !selectedClient ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <LayoutDashboard size={20} className="mr-3" />
              Painel
            </button>
            <button
              onClick={() => handleNavigate('CLIENTS')}
              className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${(currentView === 'CLIENTS' || selectedClient) ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Users size={20} className="mr-3" />
              Clientes
            </button>
            <button
              onClick={() => handleNavigate('REMINDERS')}
              className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${currentView === 'REMINDERS' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Bell size={20} className="mr-3" />
              Lembretes
              <span className="ml-auto bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-xs font-bold">3</span>
            </button>
          </nav>

          {/* User Profile Footer */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <img src="https://picsum.photos/100/100?random=99" className="w-10 h-10 rounded-full" alt="User" />
              <div>
                <p className="text-sm font-semibold text-gray-800">Admin User</p>
                <p className="text-xs text-gray-500">Gerente</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
              <LogOut size={16} className="mr-2" /> Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4 lg:hidden justify-between shrink-0">
           <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-600">
             <Menu size={24} />
           </button>
           <span className="font-semibold text-gray-800">RelacionaCRM</span>
           <div className="w-8"></div> 
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {selectedClient ? (
              <Client360 client={selectedClient} onBack={handleBackToClientList} />
            ) : (
              <>
                {currentView === 'DASHBOARD' && <Dashboard clients={clients} />}
                {currentView === 'CLIENTS' && <ClientList clients={clients} onSelectClient={handleSelectClient} />}
                {currentView === 'REMINDERS' && <Reminders clients={clients} onSelectClient={handleSelectClient} />}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;