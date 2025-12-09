import React from 'react';
import { Client } from '../types';
import { Calendar, Gift, ShoppingBag } from 'lucide-react';

interface RemindersProps {
  clients: Client[];
  onSelectClient: (client: Client) => void;
}

const Reminders: React.FC<RemindersProps> = ({ clients, onSelectClient }) => {
  const today = new Date();
  
  // Helper to check if date is within next 7 days ignoring year
  const isUpcoming = (dateStr: string) => {
    const d = new Date(dateStr);
    const currentYearDate = new Date(today.getFullYear(), d.getMonth(), d.getDate());
    
    // Handle wrap around year end if needed, but for simplicity:
    const diffTime = currentYearDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays >= 0 && diffDays <= 7;
  };

  const upcomingBirthdays = clients.filter(c => isUpcoming(c.birthDate));
  
  // Mock logic for "Repurchase" - clients who bought > 60 days ago
  const repurchaseCandidates = clients.filter(c => {
    const lastPurchase = new Date(c.lastPurchaseDate);
    const diffTime = Math.abs(today.getTime() - lastPurchase.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 60 && diffDays < 90; // "Sweet spot" for repurchase
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">Agenda de Relacionamento</h2>

      {/* Birthdays Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
            <Gift size={20} />
          </div>
          <h3 className="text-lg font-semibold text-gray-700">Aniversariantes da Semana</h3>
        </div>
        
        {upcomingBirthdays.length > 0 ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {upcomingBirthdays.map(client => {
               const bday = new Date(client.birthDate);
               const bdayString = `${bday.getDate()}/${bday.getMonth()+1}`;
               return (
                 <div key={client.id} className="bg-white p-4 rounded-xl shadow-sm border border-pink-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={client.avatar} className="w-10 h-10 rounded-full" alt="" />
                      <div>
                        <p className="font-semibold text-gray-800">{client.name}</p>
                        <p className="text-xs text-gray-500">Dia {bdayString}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => onSelectClient(client)}
                      className="text-xs bg-pink-50 text-pink-600 px-3 py-1.5 rounded hover:bg-pink-100 font-medium"
                    >
                      Enviar Parabéns
                    </button>
                 </div>
               )
             })}
           </div>
        ) : (
          <p className="text-gray-500 text-sm italic">Nenhum aniversariante nos próximos dias.</p>
        )}
      </section>

      {/* Repurchase Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <ShoppingBag size={20} />
          </div>
          <h3 className="text-lg font-semibold text-gray-700">Oportunidades de Recompra (60+ dias)</h3>
        </div>

        {repurchaseCandidates.length > 0 ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {repurchaseCandidates.map(client => (
                 <div key={client.id} className="bg-white p-4 rounded-xl shadow-sm border border-blue-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={client.avatar} className="w-10 h-10 rounded-full" alt="" />
                      <div>
                        <p className="font-semibold text-gray-800">{client.name}</p>
                        <p className="text-xs text-gray-500">Última: {new Date(client.lastPurchaseDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => onSelectClient(client)}
                      className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded hover:bg-blue-100 font-medium"
                    >
                      Oferecer Reposição
                    </button>
                 </div>
             ))}
           </div>
        ) : (
          <p className="text-gray-500 text-sm italic">Nenhuma oportunidade de recompra identificada hoje.</p>
        )}
      </section>
    </div>
  );
};

export default Reminders;