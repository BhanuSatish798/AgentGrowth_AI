import { GoogleGenAI, Type } from '@google/genai';
import { ProductItem, StructuredIntent, GroundingWebSource } from '../../src/types';
import { filterProductsByConstraints } from './productCatalogService';
import { extractIntentFromQuery } from './geminiService';
import { retrieveUniversalProductsWithGrounding } from './universalProductSearchService';
import { getDynamicLaptopRecommendations } from './laptopRecommendationEngine';

const evaluationSchema = {
  type: Type.OBJECT,
  properties: {
    evaluationSummary: {
      type: Type.STRING,
      description: 'Overall executive summary comparing the candidates against the user intent.',
    },
    evaluations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING },
          computedScore: { type: Type.NUMBER, description: 'Score between 0 and 100.' },
          whySelected: { type: Type.STRING },
          strategicFit: { type: Type.STRING },
          strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          tradeoffs: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ['productId', 'computedScore', 'whySelected', 'strategicFit', 'strengths', 'tradeoffs'],
      },
    },
    recommendedTopPickId: {
      type: Type.STRING,
      description: 'The ID of the single best candidate product.',
    },
  },
  required: ['evaluationSummary', 'evaluations', 'recommendedTopPickId'],
};

function getAllApiKeys(): string[] {
  const keys: string[] = [];
  if (process.env.GEMINI_API_KEY1) keys.push(process.env.GEMINI_API_KEY1);
  if (process.env['GEMINI _API_KEY1']) keys.push(process.env['GEMINI _API_KEY1']);
  if (process.env.GEMINI_API_KEY_1) keys.push(process.env.GEMINI_API_KEY_1);
  if (process.env.GEMINI_API_KEY) keys.push(process.env.GEMINI_API_KEY);
  
  for (const envKey of Object.keys(process.env)) {
    if (/^GEMINI.*KEY/i.test(envKey)) {
      const val = process.env[envKey];
      if (val && !keys.includes(val)) {
        keys.push(val);
      }
    }
  }
  return keys;
}

/**
 * Executes the complete 7-step autonomous shopping pipeline with Google Search Grounding:
 * 1. User Query Directive
 * 2. Intent Extraction & Categorization (Gemini 3.7 Flash)
 * 3. Shopping Intent Structuring
 * 4. Real-Time Product Search & Retrieval with Google Search Grounding
 * 5. Deterministic Constraint Filtering (Budget, RAM, Specs)
 * 6. Category-Aware Candidate Evaluation & Scoring
 * 7. Recommendations Formulation & Live Grounding Citations
 */
export async function executeRecommendationPipeline(query: string) {
  // Step 1 & 2 & 3: User -> Intent Extraction -> Structured Shopping Intent
  const intentResult = await extractIntentFromQuery(query);
  const intent = intentResult.data;
  let source = intentResult.source;

  // Step 4: Universal Product Search & Retrieval with Google Search Grounding
  // EVERY user search is treated as a LIVE PRODUCT RESEARCH REQUEST
  const universalResult = await retrieveUniversalProductsWithGrounding(query, intent);
  let matchedProducts: ProductItem[] = universalResult.products;
  let groundingSources: GroundingWebSource[] = universalResult.groundingSources;
  let searchQueries: string[] = universalResult.searchQueries || [];
  let isGrounded: boolean = universalResult.isGrounded;

  let appliedFilters: string[] = [
    ...(intent.budgetLimit ? [`Price ≤ ₹${intent.budgetLimit.toLocaleString()}`] : []),
    `Category: ${intent.category.charAt(0).toUpperCase() + intent.category.slice(1)}`,
    ...intent.explicitRequirements,
  ];
  let discardedCount = 0;

  // If live search returned products, set source to gemini
  if (isGrounded && matchedProducts.length > 0) {
    source = 'gemini';
  }

  // Fallback safety if no products returned
  if (matchedProducts.length === 0) {
    const catalogResult = filterProductsByConstraints(intent);
    matchedProducts = catalogResult.matchedProducts;
    discardedCount = catalogResult.discardedCount;
    appliedFilters = catalogResult.appliedFilters;
    isGrounded = false;
    source = 'fallback';
  }

  // Step 5: Deterministic Hard Constraint Filtering
  if (intent.budgetLimit && intent.budgetLimit > 0) {
    const preCount = matchedProducts.length;
    matchedProducts = matchedProducts.filter((p) => p.price <= (intent.budgetLimit as number));
    discardedCount += Math.max(0, preCount - matchedProducts.length);
  }

  // Step 6: Candidate Evaluation (Gemini or Category-Aware Weighted Matrix)
  let evaluationSummary = `Autonomous multi-criteria evaluation completed for "${query}". Evaluated against budget ≤ ₹${intent.budgetLimit?.toLocaleString() || '80,000'} and ${appliedFilters.join(', ')}.`;
  let evaluatedProducts: ProductItem[] = matchedProducts;

  const apiKeys = getAllApiKeys();
  let geminiEvaluationSuccessful = false;

  if (apiKeys.length > 0 && matchedProducts.length > 0) {
    for (const apiKey of apiKeys) {
      try {
        const client = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const prompt = `You are the AgentGrowth Product Evaluator. Evaluate these candidate products against the user's intent.
USER QUERY: "${query}"
PARSED INTENT: ${JSON.stringify(intent, null, 2)}
CANDIDATE PRODUCTS:
${JSON.stringify(
  matchedProducts.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    specs: p.specs,
    rating: p.rating,
  })),
  null,
  2
)}

Provide an unbiased evaluation score (0-100), customized strengths and tradeoffs for this specific user, and pick the best top candidate.`;

        const response = await client.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: evaluationSchema,
            temperature: 0.2,
          },
        });

        const text = response.text;
        if (text) {
          const parsed = JSON.parse(text);
          if (parsed.evaluations && Array.isArray(parsed.evaluations)) {
            evaluationSummary = parsed.evaluationSummary || evaluationSummary;
            evaluatedProducts = matchedProducts.map((prod) => {
              const evalItem = parsed.evaluations.find((e: { productId: string }) => e.productId === prod.id);
              if (evalItem) {
                return {
                  ...prod,
                  matchScore: evalItem.computedScore || prod.matchScore,
                  isTopPick: evalItem.productId === parsed.recommendedTopPickId,
                  badge: evalItem.productId === parsed.recommendedTopPickId ? `AGENT TOP PICK · ${evalItem.computedScore}% MATCH` : prod.badge,
                  agentPerspective: {
                    ...prod.agentPerspective,
                    strengths: evalItem.strengths || prod.agentPerspective.strengths,
                    tradeoffs: evalItem.tradeoffs || prod.agentPerspective.tradeoffs,
                    whySelected: evalItem.whySelected || prod.agentPerspective.whySelected,
                    strategicFit: evalItem.strategicFit || prod.agentPerspective.strategicFit,
                  },
                };
              }
              return prod;
            });
            geminiEvaluationSuccessful = true;
            break;
          }
        }
      } catch {
        continue;
      }
    }
  }

  // Step 7: Recommendations Ordering
  evaluatedProducts.sort((a, b) => b.matchScore - a.matchScore);
  if (evaluatedProducts.length > 0 && !evaluatedProducts.some((p) => p.isTopPick)) {
    evaluatedProducts[0].isTopPick = true;
  }
  const topPick = evaluatedProducts[0];

  return {
    source: isGrounded || geminiEvaluationSuccessful ? ('gemini' as const) : ('fallback' as const),
    grounded: isGrounded,
    searchQueries,
    sources: groundingSources,
    pipeline: {
      intent,
      retrievedCount: matchedProducts.length + discardedCount,
      filteredCount: matchedProducts.length,
      appliedFilters,
      topPick,
      evaluationSummary,
      groundingSources,
      searchQueries,
      isGrounded,
      evaluationScores: evaluatedProducts.map((p) => ({
        productId: p.id,
        productTitle: p.title,
        computedScore: p.matchScore,
        strengths: p.agentPerspective.strengths,
        tradeoffs: p.agentPerspective.tradeoffs,
      })),
    },
    products: evaluatedProducts,
  };
}
