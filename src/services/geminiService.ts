import { GoogleGenAI } from '@google/genai';
import { ClientData } from '../types';

// Initialize the Gemini client
const getGenAI = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('Gemini API key not found. AI analysis will be disabled.');
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export interface IntakeAnalysis {
  summary: string;
  recommendedServices: string[];
  estimatedComplexity: 'Simple' | 'Moderate' | 'Complex';
  keyConsiderations: string[];
  nextSteps: string[];
  aiOpportunities?: string[];
}

export async function analyzeIntakeData(data: ClientData): Promise<IntakeAnalysis | null> {
  const genAI = getGenAI();
  
  if (!genAI) {
    // Return mock analysis if no API key
    return {
      summary: 'AI analysis unavailable - API key not configured.',
      recommendedServices: data.services,
      estimatedComplexity: 'Moderate',
      keyConsiderations: ['Please configure Gemini API key for full analysis'],
      nextSteps: ['Complete intake form', 'Schedule consultation'],
      aiOpportunities: data.services.includes('AI as a Service (AIIO)') 
        ? ['Workflow automation', 'Document processing', 'Client communication'] 
        : undefined
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert tax and business consultant at ALL LINES BUSINESS SOLUTIONS. Analyze this client intake data and provide strategic recommendations.

CLIENT DATA:
- Name: ${data.firstName} ${data.lastName}
- Business: ${data.businessName || 'Individual'}
- Services Requested: ${data.services.join(', ')}
- Entity Type: ${data.entityType || 'N/A'}
- Filing Status: ${data.filingStatus || 'N/A'}
- Estimated Income: ${data.estimatedIncome || 'N/A'}
${data.aiDetails ? `
AI/AUTOMATION NEEDS:
- Service Types: ${data.aiDetails.aiServiceTypes.join(', ')}
- Current Software: ${data.aiDetails.currentSoftware}
- Pain Points: ${data.aiDetails.painPoints.join(', ')}
- Budget: ${data.aiDetails.budgetRange}
- Timeline: ${data.aiDetails.timeline}
- Primary Goal: ${data.aiDetails.primaryAutomationGoal}
` : ''}

Provide a JSON response with:
1. summary: Brief overview of client needs (2-3 sentences)
2. recommendedServices: Array of specific services to focus on
3. estimatedComplexity: "Simple", "Moderate", or "Complex"
4. keyConsiderations: Array of important factors (max 4)
5. nextSteps: Array of recommended actions (max 4)
${data.services.includes('AI as a Service (AIIO)') ? '6. aiOpportunities: Array of specific AI automation opportunities (max 4)' : ''}

Respond ONLY with valid JSON, no markdown.
`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    // Parse the JSON response
    const analysis = JSON.parse(text);
    return analysis as IntakeAnalysis;
    
  } catch (error) {
    console.error('Gemini analysis error:', error);
    return {
      summary: 'Unable to complete AI analysis. Our team will review your submission manually.',
      recommendedServices: data.services,
      estimatedComplexity: 'Moderate',
      keyConsiderations: ['Manual review required'],
      nextSteps: ['Our team will contact you within 24 hours'],
    };
  }
}

export default analyzeIntakeData;
