
import { GoogleGenAI } from "@google/genai";
import { BusinessArea } from '../types';

const getBusinessAdvice = async (
  url: string,
  area: BusinessArea,
  question: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Você é um consultor de estratégia de negócios de classe mundial, com profunda experiência em marketing digital, otimização de vendas, desenvolvimento de produtos e eficiência operacional para negócios online, especialmente no setor de design e serviços criativos.

    Sua tarefa é analisar o negócio na URL: ${url} e fornecer conselhos estratégicos com base na área de foco do usuário e na pergunta específica.

    **URL do Negócio:** ${url}
    **Área de Foco:** ${area}
    **Pergunta do Usuário:** ${question}

    **Instruções:**

    1.  **Analise o Website:** Navegue e analise brevemente a URL fornecida (${url}). Preste atenção à sua proposta de valor, público-alvo, serviços oferecidos, experiência do usuário (UX) e chamadas para ação (CTAs).
    2.  **Aborde a Solicitação Principal:** Com base em sua análise e no foco do usuário em "${area}", forneça uma estratégia abrangente e acionável.
    3.  **Estruture Sua Resposta:** Formate sua saída usando Markdown para clareza e legibilidade. Use títulos, listas com marcadores e texto em negrito para organizar seus conselhos. A resposta deve ter as seguintes seções:
        *   **## 🎯 Análise do Core Business**: Um breve resumo do que você percebe ser o negócio principal e os pontos fortes da empresa com base no site.
        *   **## 🔍 Pontos de Foco Estratégico para ${area}**: Forneça de 3 a 5 recomendações concretas e acionáveis dentro da área de foco escolhida. Para cada recomendação, explique o 'o quê', o 'porquê' e o 'como'. Se não houver pontos negativos, foque em pontos de melhoria e oportunidades.
        *   **## 🚀 Próximos Passos**: Uma conclusão curta e encorajadora com um resumo dos próximos passos mais críticos.
    4.  **Tom:** Seu tom deve ser profissional, encorajador e autoritário. Você é um consultor especialista guiando um cliente para o sucesso.
    5.  **Idioma:** Responda inteiramente em Português do Brasil (pt-BR).
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Ocorreu um erro ao gerar a consultoria: ${error.message}. Verifique o console para mais detalhes.`;
    }
    return "Ocorreu um erro desconhecido ao gerar a consultoria.";
  }
};

export default getBusinessAdvice;
