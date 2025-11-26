import { GoogleGenAI } from "@google/genai";
import { StateData, Disease } from "../types";

// Use process.env.API_KEY as required.
// We initialize safely to prevent crashes if the environment is not fully configured,
// but we respect the instruction to use process.env.API_KEY.
const getApiKey = () => {
  try {
    return process.env.API_KEY;
  } catch (e) {
    return undefined;
  }
};

const apiKey = getApiKey();
// Initialize with key or empty string to allow instantiation; calls will be guarded.
const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export const generateEpidemiologicalReport = async (state: StateData, recentRainfall: number, cattlePriceTrend: string): Promise<string> => {
  // Fallback content to ensure UI functionality if API fails
  const mockReport = `[OFFLINE MODE] Based on available data for ${state.name} State, the risk of ${state.dominantDisease} is currently ${state.riskLevel}. Recent rainfall of ${recentRainfall}mm and ${cattlePriceTrend} market trends suggest potential vector proliferation. Recommended interventions: 1) Increase vaccination coverage in ${state.name} border LGAs. 2) Restrict night grazing. 3) Monitor water sources for contamination.`;

  if (!apiKey) {
      console.warn("API Key missing or invalid. Returning offline report.");
      return mockReport;
  }

  try {
    const model = ai.models;
    const prompt = `
      Act as a senior veterinary epidemiologist for Northern Nigeria. 
      Analyze the following data for ${state.name} State:
      - Current Disease Risk: ${state.riskLevel} (${state.currentRisk * 100}%)
      - Dominant Pathogen: ${state.dominantDisease}
      - Recent Rainfall (14-day avg): ${recentRainfall}mm
      - Cattle Market Price Trend: ${cattlePriceTrend}
      
      Provide a concise, professional 1-paragraph risk assessment focusing on transmission vectors (vectors, water, movement) and recommend 3 immediate interventions.
    `;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || mockReport;
  } catch (error) {
    console.error("Gemini API Error (Epidemiology Report):", error);
    // Return fallback to keep app usable
    return mockReport;
  }
};

export const translateToHausa = async (englishText: string): Promise<string> => {
  // Fallback translation
  const mockTranslation = `[OFFLINE] GARGADI: ${englishText.substring(0, 50)}... (Fassarar bata samuwa saboda matsalar hanyar sadarwa)`;
    
  if (!apiKey) return mockTranslation;

  try {
    const model = ai.models;
    const prompt = `
      Translate the following urgent veterinary alert into standard, clear Hausa suitable for herdsmen in Northern Nigeria. 
      Ensure the tone is urgent and authoritative.
      
      English: "${englishText}"
      
      Return ONLY the Hausa translation.
    `;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || mockTranslation;
  } catch (error) {
    console.error("Gemini API Error (Translation):", error);
    return mockTranslation;
  }
};