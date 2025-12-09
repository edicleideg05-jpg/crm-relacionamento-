import { GoogleGenAI, Type } from "@google/genai";
import { Client, AIAssistantResponse } from '../types';

// Use environment variable for API Key
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to sanitize client data for the prompt to save tokens and privacy (conceptually)
const sanitizeClient = (client: Client) => ({
  name: client.name,
  segment: client.segment,
  lastPurchase: client.lastPurchaseDate,
  totalSpent: client.totalSpent,
  mood: client.mood,
  preferences: client.preferences,
  lastProducts: client.purchases.length > 0 ? client.purchases[0].products.map(p => p.name).join(', ') : 'Nenhum',
  tags: client.tags.join(', ')
});

export const generateMessage = async (client: Client, context: string): Promise<string> => {
  if (!apiKey) return "Erro: API Key não configurada.";

  const prompt = `
    Você é um assistente de CRM especialista em copywriting.
    Crie uma mensagem curta, personalizada e persuasiva para enviar via WhatsApp para o cliente abaixo.
    
    Dados do Cliente:
    ${JSON.stringify(sanitizeClient(client))}
    
    Contexto da Mensagem: ${context}
    
    Instruções:
    - Use o nome do cliente.
    - Seja amigável mas profissional.
    - Se for aniversário, parabenize.
    - Se for inativo, ofereça um incentivo sutil.
    - Inclua emojis apropriados.
    - Máximo de 3 frases.
    - NÃO inclua placeholders como [Seu Nome], assine como "Equipe RelacionaCRM".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar a mensagem.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro ao gerar mensagem. Tente novamente.";
  }
};

export const getClientInsights = async (client: Client): Promise<AIAssistantResponse> => {
  if (!apiKey) {
    return {
      messageSuggestion: "Configure a API Key para ver sugestões.",
      strategy: "Configure a API Key.",
      nextBestAction: "Configure a API Key."
    };
  }

  const prompt = `
    Analise o perfil deste cliente e sugira ações de CRM.
    
    Cliente: ${JSON.stringify(sanitizeClient(client))}
    
    Retorne APENAS um JSON com o seguinte formato:
    {
      "messageSuggestion": "Uma sugestão curta de tópico para abordar agora",
      "strategy": "Uma estratégia de fidelização baseada no segmento e humor (1 frase)",
      "nextBestAction": "A próxima melhor ação concreta (ex: oferecer produto X, ligar, enviar cupom)"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            messageSuggestion: { type: Type.STRING },
            strategy: { type: Type.STRING },
            nextBestAction: { type: Type.STRING }
          }
        }
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("Empty response");
    
    return JSON.parse(jsonStr) as AIAssistantResponse;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return {
      messageSuggestion: "Erro ao analisar dados.",
      strategy: "Tente novamente mais tarde.",
      nextBestAction: "Verificar histórico manualmente."
    };
  }
};