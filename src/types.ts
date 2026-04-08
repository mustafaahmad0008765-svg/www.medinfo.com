export interface DrugInfo {
  name: string;
  originalFormula: string;
  medicalFormula: string;
  information: string;
  sideEffects: string[];
  usage: string;
  precautions: string;
  suggestedDosage: string;
  imageUrl?: string;
}

export interface ScanResult {
  drugName: string;
  confidence: number;
  details?: DrugInfo;
}
