export interface RadarData {
  dimension: string;
  value: number;
}

export interface AnalysisResponse {
  summary: string;
  radar_data: {
    power_balance: number;
    intimacy: number;
    conflict: number;
    commitment: number;
    playfulness: number;
  };
  key_insight: string;
  action_advice: string;
  shadow_practice: {
    predicted_reply: string;
    best_response: string;
  };
  details?: {
    power_balance_desc: string;
    emotional_polarity_desc: string;
    attachment_style_desc: string;
    unspoken_translation: { original: string; decoded: string }[];
    temperature: number;
    status_definition: string;
  };
}
