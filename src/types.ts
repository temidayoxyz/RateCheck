export interface PricingAnalysisScope {
  project_type: string;
  deliverables: string[];
  estimated_complexity: string; // 'low' | 'medium' | 'high'
  estimated_hours: string;
  assumptions: string[];
}

export interface PricingAnalysisPricing {
  market_insights: string;
  recommended_price_range: string;
  recommended_price_target: string;
  price_low?: number;
  price_high?: number;
  price_target?: number;
  reasoning: string[];
}

export interface PricingAnalysisCommunication {
  quote_message: string;
  justification: string;
  pushback_response: string;
  reduced_scope_options: string;
}

export interface PricingAnalysis {
  scope: PricingAnalysisScope;
  pricing: PricingAnalysisPricing;
  communication: PricingAnalysisCommunication;
}

export interface PricingHistoryItem {
  id: string;
  date: string;
  inputs: {
    description: string;
    freelancerLevel: string;
    clientCountry: string;
    freelancerCountry: string;
    deadline: string;
    pricingType: string;
  };
  result: PricingAnalysis;
}
