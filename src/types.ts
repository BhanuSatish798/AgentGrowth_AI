export type ViewMode = 
  | 'home'
  | 'research'
  | 'evaluation'
  | 'comparison'
  | 'product-details'
  | 'decision'
  | 'activity'
  | 'watchlist';

export interface ProductSpec {
  processor: string;
  ram: string;
  storage: string;
  display: string;
  battery: string;
  batteryHours: string;
  weight: string;
  thermals: string;
  ports: string[];
  os: string;
  warranty: string;
  // Optional Category-Specific Specs
  sensor?: string;
  lensMount?: string;
  videoResolution?: string;
  stabilization?: string;
  autofocus?: string;
  ancType?: string;
  drivers?: string;
  panelType?: string;
  refreshRate?: string;
  colorGamut?: string;
  stylusSupport?: string;
  gpsType?: string;
  waterResistance?: string;
  healthSensors?: string;
}

export interface MerchantPrice {
  name: string;
  logo: string;
  price: number;
  originalPrice: number;
  delivery: string;
  inStock: boolean;
  url: string;
  isBestPrice?: boolean;
}

export interface AgentPerspectiveData {
  overallMatch: number;
  dimensionScores: {
    battery: number;
    performance: number;
    buildDisplay: number;
    valueForMoney: number;
  };
  strengths: string[];
  tradeoffs: string[];
  whySelected: string;
  strategicFit: string;
}

export interface ProductItem {
  id: string;
  category?: 'laptops' | 'smartphones' | 'audio' | 'monitors' | string;
  title: string;
  brand: string;
  model: string;
  price: number;
  originalPrice: number;
  currency: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  badge?: string;
  matchScore: number;
  isTopPick?: boolean;
  specs: ProductSpec;
  merchants: MerchantPrice[];
  agentPerspective: AgentPerspectiveData;
  keyHighlights: string[];
  priceHistory: { date: string; price: number }[];
}

export interface ScanNode {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'scanning' | 'validating' | 'complete';
  currentAction: string;
  itemsProcessed: number;
  speed: string;
}

export interface SearchDirective {
  id: string;
  rawQuery: string;
  category: string;
  budgetLimit: number;
  currency: string;
  priorities: {
    name: string;
    weight: number;
  }[];
  mustHaveSpecs: string[];
  parsedContext: string;
  timestamp: string;
}

export interface PriceWatchItem {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  currentPrice: number;
  targetPrice: number;
  startingPrice: number;
  currency: string;
  status: 'MONITORING' | 'TRIGGERED' | 'PAUSED';
  createdDate: string;
  priceDropPercentage: number;
  lastChecked: string;
  priceHistory: { date: string; price: number }[];
  retailer: string;
  autoBuyAuthorized?: boolean;
}

export interface TimelineLogEvent {
  id: string;
  traceId: string;
  timestamp: string;
  relativeTime: string;
  stage: 'INITIATED' | 'DISCOVERY' | 'SPEC_VALIDATION' | 'SENTIMENT_SYNTHESIS' | 'EVALUATION_COMPLETE' | 'DECISION_READY' | 'PRICE_WATCH_ACTIVE';
  title: string;
  description: string;
  node: string;
  latencyMs: number;
  payload?: Record<string, unknown>;
}

export interface MustHaveConstraint {
  attribute: string;
  operator: 'gte' | 'lte' | 'eq' | 'includes';
  value: string | number;
}

export interface IntentPriority {
  name: string;
  weight: number; // Normalized 0.0 to 1.0
}

export interface StructuredIntent {
  category: string;
  budgetLimit: number | null;
  currency: string;
  useCase: string;
  priorities: IntentPriority[];
  mustHaveSpecs: MustHaveConstraint[];
  explicitRequirements: string[];
  inferredPreferences: string[];
  missingConstraints: string[];
  parsedIntentSummary: string;
  needsClarification: boolean;
  clarificationPrompt?: string | null;
}

export interface AgentIntentRequest {
  query: string;
}

export type IntentSource = 'gemini' | 'fallback';

export interface AgentIntentResponse {
  status: 'success' | 'error';
  service: string;
  source: IntentSource;
  timestamp: string;
  data: StructuredIntent;
  message?: string;
}

export interface GroundingWebSource {
  title: string;
  url: string;
  domain?: string;
}

export interface RecommendationPipelineResponse {
  status: 'success' | 'error';
  service: string;
  source: IntentSource;
  grounded?: boolean;
  searchQueries?: string[];
  sources?: GroundingWebSource[];
  timestamp: string;
  pipeline: {
    intent: StructuredIntent;
    retrievedCount: number;
    filteredCount: number;
    appliedFilters: string[];
    topPick: ProductItem;
    evaluationSummary: string;
    groundingSources?: GroundingWebSource[];
    searchQueries?: string[];
    isGrounded?: boolean;
    evaluationScores: {
      productId: string;
      productTitle: string;
      computedScore: number;
      strengths: string[];
      tradeoffs: string[];
    }[];
  };
  products: ProductItem[];
  message?: string;
}
