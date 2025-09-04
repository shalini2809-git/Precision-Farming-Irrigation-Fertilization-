export interface FarmInput {
  cropType: string;
  soilType: string;
  farmSize: number;
  location: string;
  // Advanced fields
  isAdvanced: boolean;
  growthStage?: string;
  weatherForecast?: string;
  nitrogenLevel?: number;
  phosphorusLevel?: number;
  potassiumLevel?: number;
  soilOrganicMatter?: number;
  previousCrop?: string;
}

export interface IrrigationRecommendation {
  recommendation: string;
  duration_minutes: number;
  timing: string;
}

export interface FertilizationRecommendation {
  recommendation: string;
  type: string;
  amount_kg_per_acre: number;
}

export interface PestDiseaseRisk {
    risk_level: 'Low' | 'Medium' | 'High';
    potential_threats: string[];
    preventative_measures: string;
}

export interface YieldPrediction {
    predicted_yield_per_acre: string;
    confidence_level: 'Low' | 'Medium' | 'High';
    factors: string;
}

export interface SoilHealthReport {
    status: 'Poor' | 'Fair' | 'Good' | 'Excellent';
    recommendations: string;
}

export interface SustainabilityScore {
    score: number; // e.g., out of 100
    summary: string;
}

export interface CropRotationSuggestion {
    suggestions: {
        crop: string;
        reasoning: string;
    }[];
}

export interface CropInfo {
    description: string;
    ideal_conditions: {
        temperature_range_c: string;
        soil_ph: string;
        water_needs: string;
    };
    common_pests: string[];
}

export interface DailyForecast {
    day: string;
    high_temp_c: number;
    low_temp_c: number;
    conditions: string;
}

export interface ClimateAnalysis {
    summary: string;
    forecast_7_day: DailyForecast[];
}

export interface AlternativeCrop {
    crop: string;
    reasoning: string;
    market_potential: 'Low' | 'Medium' | 'High';
}

export interface AIResponse {
  summary: string;
  irrigation: IrrigationRecommendation;
  fertilization: FertilizationRecommendation;
  // Advanced fields
  pestDiseaseRisk?: PestDiseaseRisk;
  yieldPrediction?: YieldPrediction;
  soilHealth?: SoilHealthReport;
  sustainabilityScore?: SustainabilityScore;
  cropRotation?: CropRotationSuggestion;
  // New dashboard fields
  cropInfo?: CropInfo;
  climateAnalysis?: ClimateAnalysis;
  alternativeCrops?: AlternativeCrop[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
