import { GoogleGenAI, Type } from "@google/genai";
import { DrugInfo } from "@/types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const DRUG_INFO_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "The common name of the drug" },
    originalFormula: { type: Type.STRING, description: "The brand or original composition of the drug" },
    medicalFormula: { type: Type.STRING, description: "The scientific or chemical/medical formula of the drug" },
    information: { type: Type.STRING, description: "General information about the drug" },
    sideEffects: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of potential side effects"
    },
    usage: { type: Type.STRING, description: "How the drug is typically used" },
    precautions: { type: Type.STRING, description: "Precautions to take when using the drug" },
    suggestedDosage: { type: Type.STRING, description: "Typical suggested dosage" },
  },
  required: ["name", "originalFormula", "medicalFormula", "information", "sideEffects", "usage", "precautions", "suggestedDosage"]
};

export async function searchDrug(query: string): Promise<DrugInfo | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide detailed medical information for the drug: ${query}. Include its name, original formula, medical formula (scientific/chemical), general information, side effects, usage, precautions, and suggested dosage.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: DRUG_INFO_SCHEMA,
      },
    });

    const data = JSON.parse(response.text);
    
    // Get a placeholder image from Picsum based on the drug name for visual representation
    data.imageUrl = `https://picsum.photos/seed/${encodeURIComponent(data.name)}/800/600`;
    
    return data as DrugInfo;
  } catch (error) {
    console.error("Error searching drug:", error);
    return null;
  }
}

export async function scanDrugImage(base64Image: string): Promise<DrugInfo | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(",")[1] || base64Image,
          },
        },
        {
          text: "Identify the medicine in this image and provide its detailed information including name, original formula, medical formula (scientific/chemical), general information, side effects, usage, precautions, and suggested dosage. Return the data in JSON format.",
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: DRUG_INFO_SCHEMA,
      },
    });

    const data = JSON.parse(response.text);
    data.imageUrl = `https://picsum.photos/seed/${encodeURIComponent(data.name)}/800/600`;
    return data as DrugInfo;
  } catch (error) {
    console.error("Error scanning drug image:", error);
    return null;
  }
}

export async function getSuggestions(input: string): Promise<string[]> {
  if (!input || input.length < 2) return [];
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a list of 5 common medicine names that start with or are related to: "${input}". Return as a simple JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error getting suggestions:", error);
    return [];
  }
}
