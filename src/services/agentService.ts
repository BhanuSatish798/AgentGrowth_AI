import { AgentIntentRequest, AgentIntentResponse } from '../types';

export interface HealthCheckResponse {
  status: string;
  service: string;
}

export interface ServiceResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Health check verification for the Express backend layer
 */
export async function checkApiHealth(): Promise<ServiceResult<HealthCheckResponse>> {
  try {
    const response = await fetch('/api/health', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Server health check failed with status: ${response.status}`,
      };
    }

    const data: HealthCheckResponse = await response.json();
    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      error: 'Backend service is currently unavailable. Please ensure the server is running.',
    };
  }
}

/**
 * Submits user search query to the Express backend for intent analysis.
 * The backend proxies communication to ensure API keys remain strictly server-side.
 */
export async function analyzeIntent(query: string): Promise<ServiceResult<AgentIntentResponse>> {
  const trimmed = query?.trim();
  if (!trimmed) {
    return {
      success: false,
      error: 'Please enter a search directive or product requirements.',
    };
  }

  if (trimmed.length > 1000) {
    return {
      success: false,
      error: 'Query exceeds maximum allowed length of 1000 characters.',
    };
  }

  const payload: AgentIntentRequest = {
    query: trimmed,
  };

  try {
    const response = await fetch('/api/agent/intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorMessage = `Server error (${response.status})`;
      try {
        const errorBody = await response.json();
        if (errorBody && errorBody.message) {
          errorMessage = errorBody.message;
        }
      } catch {
        // Fall back to status message
      }

      return {
        success: false,
        error: errorMessage,
      };
    }

    const data: AgentIntentResponse = await response.json();
    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      error: 'Unable to communicate with the AgentGrowth backend. Check connection or try again.',
    };
  }
}

/**
 * Triggers the end-to-end autonomous recommendation pipeline:
 * User -> Gemini -> Intent -> Retrieval -> Constraint Filtering -> Evaluation -> Real Recommendations
 */
export async function fetchRecommendations(query: string): Promise<ServiceResult<import('../types').RecommendationPipelineResponse>> {
  const trimmed = query?.trim();
  if (!trimmed) {
    return {
      success: false,
      error: 'Please enter a search directive or product requirements.',
    };
  }

  try {
    const response = await fetch('/api/agent/recommend', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: trimmed }),
    });

    if (!response.ok) {
      let errorMessage = `Server error (${response.status})`;
      try {
        const errorBody = await response.json();
        if (errorBody && errorBody.message) {
          errorMessage = errorBody.message;
        }
      } catch {
        // Fall back
      }
      return {
        success: false,
        error: errorMessage,
      };
    }

    const data: import('../types').RecommendationPipelineResponse = await response.json();
    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      error: 'Unable to connect to the recommendation pipeline service.',
    };
  }
}
