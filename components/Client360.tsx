import React, { useState, useEffect } from 'react';
import { Client, Mood, Segment, AIAssistantResponse } from '../types';
import { ArrowLeft, MessageCircle, Mail, Phone, ShoppingBag, Clock, Heart, Tag, Edit, Send } from 'lucide-react';
import { generateMessage, getClientInsights } from '../services/geminiService';

interface Client360Props {
  client: Client;
  onBack: () => void;
}

const Client360: React.FC<Client360Props> = ({ client, onBack }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'HISTORY' | 'NOTES'>('OVERVIEW');
  const [generatedMessage, setGeneratedMessage] = useState<string>('');
  const [isGeneratingMsg, setIsGeneratingMsg] = useState(false);
  const [aiInsights, setAiInsights] = useState<AIAssistantResponse | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  // Fetch AI insights on mount
  useEffect(() => {
    const fetchInsights = async () => {
      setLoadingInsights(true);
      const insights = await getClientInsights(client);
      setAiInsights(insights);
      setLoadingInsights(false);
    };
    fetchInsights();
    // Reset message when client changes
    setGeneratedMessage('');
  }, [client]);

  const handleGenerateMessage = async (context: string) => {
    setIsGeneratingMsg(true);
    const msg = await generateMessage(client, context);
    setGeneratedMessage(msg);
    setIsGeneratingMsg(false);
  };

  const getMoodColor = (mood: Mood) => {
    if (mood === Mood.HAPPY) return 'text-emerald-500';
    if (mood === Mood.NEUTRAL) return 'text-gray-400';
    return 'text-red-500';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onBack} className="flex items-center text-gray-600 hover:text-indigo-600 transition mb-4">
        <ArrowLeft size={18} className="mr-2" /> Voltar para lista
      </button>

      {/* Header Profile */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Heart size={120} />
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
          <img 
            src={client.avatar} 
            alt={client.name} 
            className="w-24 h-24 rounded-full border-4 border-indigo-50 object-cover shadow-sm"
          />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border 
                ${client.segment === Segment.VIP ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-gray-100 text-gray-600'}`}>
                {client.segment}
              </span>
              <span title={`Humor: ${client.mood}`} className={getMoodColor(client.mood)}>
                 <Heart fill="currentColor" size={20} />
              </span>
            </div>
            <p className="text-gray-500 mb-4 flex items-center gap-4 text-sm">
              <span>{client.email}</span>
              <span>•</span>
              <span>{client.phone}</span>
            </p>
            
            <div className="flex gap-3">
              <button 
                onClick={() => handleGenerateMessage('Padrão: Olá, tudo bem?')}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
              >
                <MessageCircle size={16} /> WhatsApp
              </button>
              <button 
                 onClick={() => handleGenerateMessage('Assunto: Novidade especial')}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                <Mail size={16} /> Email
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 text-center border-l border-gray-100 pl-6 hidden lg:grid">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">LTV</p>
              <p className="text-xl font-bold text-gray-800">R$ {client.totalSpent}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Compras</p>
              <p className="text-xl font-bold text-gray-800">{client.purchases.length}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Ticket Médio</p>
              <p className="text-xl font-bold text-gray-800">
                R$ {client.purchases.length > 0 ? Math.round(client.totalSpent / client.purchases.length) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Details & AI */}
        <div className="space-y-6 lg:col-span-2">
           {/* AI Message Generator */}
           <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 bg-gradient-to-br from-white to-indigo-50/50">
            <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
              ✨ Assistente de Mensagens (IA)
            </h3>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-medium text-gray-500 uppercase self-center mr-2">Gerar para:</span>
              <button onClick={() => handleGenerateMessage('Aniversário')} className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-xs text-indigo-600 hover:bg-indigo-50">🎂 Aniversário</button>
              <button onClick={() => handleGenerateMessage('Recuperação de Inativo')} className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-xs text-indigo-600 hover:bg-indigo-50">🕰️ Inativo</button>
              <button onClick={() => handleGenerateMessage('Pós-venda agradecimento')} className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-xs text-indigo-600 hover:bg-indigo-50">🛍️ Pós-venda</button>
              <button onClick={() => handleGenerateMessage('Oferta VIP')} className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-xs text-indigo-600 hover:bg-indigo-50">🌟 Oferta VIP</button>
            </div>

            {isGeneratingMsg ? (
              <div className="h-24 flex items-center justify-center text-gray-400 text-sm animate-pulse bg-gray-50 rounded-lg">
                Escrevendo mensagem personalizada com IA...
              </div>
            ) : (
              <textarea 
                className="w-full p-4 bg-white border border-indigo-100 rounded-lg text-gray-700 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none resize-none shadow-sm"
                rows={4}
                value={generatedMessage}
                onChange={(e) => setGeneratedMessage(e.target.value)}
                placeholder="Selecione um tópico acima para gerar a mensagem..."
              ></textarea>
            )}
            
            {generatedMessage && (
              <div className="flex justify-end mt-2">
                <button className="flex items-center gap-2 text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition">
                  <Send size={14} /> Enviar Agora
                </button>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[400px]">
            <div className="flex border-b border-gray-100">
              <button 
                onClick={() => setActiveTab('OVERVIEW')}
                className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition ${activeTab === 'OVERVIEW' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Visão Geral
              </button>
              <button 
                onClick={() => setActiveTab('HISTORY')}
                className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition ${activeTab === 'HISTORY' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Histórico de Compras
              </button>
              <button 
                onClick={() => setActiveTab('NOTES')}
                className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition ${activeTab === 'NOTES' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Notas & Obs
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'OVERVIEW' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase mb-3">Preferências</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Canal Preferido</span>
                        <span className="font-medium text-gray-800">{client.preferences.contactChannel}</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Estilo</span>
                        <span className="font-medium text-gray-800">{client.preferences.style || 'N/A'}</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Tamanho</span>
                        <span className="font-medium text-gray-800">{client.preferences.size || 'N/A'}</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Cor Favorita</span>
                        <div className="flex items-center gap-2">
                           <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: client.preferences.favoriteColor === 'Azul' ? 'blue' : client.preferences.favoriteColor === 'Vermelho' ? 'red' : 'gray' }}></div>
                           <span className="font-medium text-gray-800">{client.preferences.favoriteColor || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {client.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full flex items-center gap-1">
                          <Tag size={12} /> {tag}
                        </span>
                      ))}
                      <button className="text-xs text-indigo-600 hover:underline px-2">+ Adicionar</button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'HISTORY' && (
                <div className="space-y-4">
                  {client.purchases.length === 0 ? (
                    <p className="text-gray-500 text-sm">Nenhuma compra registrada.</p>
                  ) : (
                    client.purchases.map(purchase => (
                      <div key={purchase.id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                        <div className="bg-indigo-50 p-3 rounded-lg h-fit">
                          <ShoppingBag size={20} className="text-indigo-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h5 className="font-semibold text-gray-800">Compra #{purchase.id.toUpperCase()}</h5>
                            <span className="text-sm font-bold text-gray-900">R$ {purchase.total}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-2">{new Date(purchase.date).toLocaleDateString('pt-BR')}</p>
                          <div className="flex gap-2 overflow-x-auto pb-2">
                            {purchase.products.map(prod => (
                              <div key={prod.id} className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded border border-gray-200 overflow-hidden" title={prod.name}>
                                <img src={prod.image} className="w-full h-full object-cover" alt={prod.name} />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'NOTES' && (
                <div className="space-y-4">
                  {client.notes.map(note => (
                    <div key={note.id} className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                      <p className="text-gray-800 text-sm mb-2">{note.content}</p>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>{new Date(note.date).toLocaleDateString()} por <strong>{note.author}</strong></span>
                      </div>
                    </div>
                  ))}
                   <div className="mt-4">
                    <textarea className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-indigo-500 focus:outline-none" placeholder="Adicionar nova nota..." rows={2}></textarea>
                    <button className="mt-2 text-xs bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-gray-700">Salvar Nota</button>
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: AI Insights & Recommendation */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="bg-white/20 p-1 rounded">🤖</span> Insight Estratégico
            </h3>
            
            {loadingInsights ? (
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                <div className="h-4 bg-white/20 rounded w-full"></div>
                <div className="h-4 bg-white/20 rounded w-5/6"></div>
              </div>
            ) : aiInsights ? (
              <div className="space-y-4 text-indigo-100 text-sm">
                <div>
                  <p className="text-xs uppercase font-bold text-indigo-300 mb-1">Estratégia</p>
                  <p>{aiInsights.strategy}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-indigo-300 mb-1">Próxima Melhor Ação</p>
                  <p className="bg-white/10 p-2 rounded border border-white/10">{aiInsights.nextBestAction}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-indigo-300 mb-1">Sugestão de Tópico</p>
                  <p className="italic">"{aiInsights.messageSuggestion}"</p>
                </div>
              </div>
            ) : (
              <p className="text-sm">Não foi possível carregar insights.</p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
             <h3 className="font-bold text-gray-800 mb-4">Ofertas Recomendadas</h3>
             <div className="space-y-3">
               <div className="flex gap-3 items-center group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                    <img src="https://picsum.photos/100/100?random=20" className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600">Kit Essenciais</p>
                    <p className="text-xs text-gray-500">Baseado na última compra</p>
                  </div>
                  <button className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Send size={16} /></button>
               </div>
               <div className="flex gap-3 items-center group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                    <img src="https://picsum.photos/100/100?random=21" className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600">Novo Perfume</p>
                    <p className="text-xs text-gray-500">Lançamento da marca</p>
                  </div>
                  <button className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Send size={16} /></button>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Client360;