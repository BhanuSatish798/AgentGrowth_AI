import { GoogleGenAI, Type } from '@google/genai';
import { StructuredIntent, MustHaveConstraint, IntentPriority } from '../../src/types';

// Structured Schema Definition for Gemini Output
const structuredIntentSchema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      description: "Product category (e.g. 'laptops', 'smartphones', 'monitors', 'cameras', 'headphones', 'tablets', or 'unknown').",
    },
    budgetLimit: {
      type: Type.NUMBER,
      description: "Maximum budget limit stated by the user as a raw integer/number. If no budget limit is mentioned, omit or return null.",
    },
    currency: {
      type: Type.STRING,
      description: "Normalized currency code (e.g. 'INR', 'USD', 'EUR'). Default to 'INR' if user uses ₹, Rs, INR, or Indian context; 'USD' for $.",
    },
    useCase: {
      type: Type.STRING,
      description: "Primary intended use case (e.g. 'programming', 'gaming', 'video editing', 'general productivity', 'photography').",
    },
    priorities: {
      type: Type.ARRAY,
      description: "Key evaluation priority dimensions with decimal weights summing to 1.0.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "Dimension name (e.g. 'Performance', 'Battery Endurance', 'Display Quality', 'Portability', 'Camera Quality', 'Value for Money').",
          },
          weight: {
            type: Type.NUMBER,
            description: "Decimal weight between 0.05 and 0.60 representing relative importance. All weights must sum to 1.0.",
          },
        },
        required: ['name', 'weight'],
      },
    },
    mustHaveSpecs: {
      type: Type.ARRAY,
      description: "Strict technical constraints explicitly demanded by the user (e.g. 16GB RAM, 1TB SSD).",
      items: {
        type: Type.OBJECT,
        properties: {
          attribute: {
            type: Type.STRING,
            description: "Specification attribute key (e.g. 'ramGB', 'storageGB', 'batteryHours', 'weightKg', 'screenSizeInches').",
          },
          operator: {
            type: Type.STRING,
            description: "Comparison operator: 'gte', 'lte', 'eq', 'includes'.",
          },
          value: {
            type: Type.STRING,
            description: "Constraint target value (e.g. '16', '1024', '1.5', 'OLED').",
          },
        },
        required: ['attribute', 'operator', 'value'],
      },
    },
    explicitRequirements: {
      type: Type.ARRAY,
      description: "List of requirements explicitly stated in the user's prompt word-for-word or direct intent.",
      items: {
        type: Type.STRING,
      },
    },
    inferredPreferences: {
      type: Type.ARRAY,
      description: "List of reasonable preferences inferred from the use-case. Do NOT claim these were explicitly demanded.",
      items: {
        type: Type.STRING,
      },
    },
    missingConstraints: {
      type: Type.ARRAY,
      description: "List of key missing parameters that would help narrow choices (e.g. 'budgetLimit', 'screenSize', 'brandPreference').",
      items: {
        type: Type.STRING,
      },
    },
    parsedIntentSummary: {
      type: Type.STRING,
      description: "A clear, concise summary of the parsed shopping intent (e.g. 'Goal: Developer Laptop · Budget: ≤ ₹80,000 · RAM: ≥ 16GB').",
    },
    needsClarification: {
      type: Type.BOOLEAN,
      description: "True if the request is excessively vague or category is 'unknown'.",
    },
    clarificationPrompt: {
      type: Type.STRING,
      description: "Optional polite suggestion if clarification is needed.",
    },
  },
  required: [
    'category',
    'currency',
    'useCase',
    'priorities',
    'mustHaveSpecs',
    'explicitRequirements',
    'inferredPreferences',
    'missingConstraints',
    'parsedIntentSummary',
    'needsClarification',
  ],
};

const SYSTEM_INSTRUCTION = `You are the AgentGrowth Universal Intent Extraction Engine, an expert e-commerce shopping agent.
Your task is to analyze natural language user shopping queries across all product categories and decompose them into structured, strongly-typed machine-readable JSON data.

CRITICAL RULES:
1. EXPLICIT vs INFERRED DISTINCTION:
   - "explicitRequirements": ONLY include specs, budgets, brands, or features the user DIRECTLY and EXPLICITLY stated in their query (e.g., "16GB RAM", "noise cancellation", "under ₹10,000", "for programming", "with stylus", "4K resolution", "good camera").
   - "inferredPreferences": Include reasonable secondary considerations derived from the use case (e.g., programming -> high multi-core speed & comfortable keyboard; travel photography -> lightweight & fast autofocus; coding monitor -> eye-care & text clarity).
   - User's explicit requirements MUST ALWAYS receive HIGHER priority weights than inferred preferences.

2. CATEGORY-SPECIFIC PRIORITIES:
   You MUST select priority dimensions appropriate to the exact product category:
   - 'headphones' / 'audio':
     * ANC & Active Noise Cancellation (especially when user requests noise cancellation / ANC / quiet)
     * Audio Quality & Soundstage (frequency response, bass fidelity, clarity)
     * Comfort & Ergonomics (earpad softness, clamping force, weight)
     * Battery Life & Quick Charge (playback hours, fast charging)
     * Value for Money
     (Never use laptop or smartphone dimensions like CPU, screen resolution, or camera)
   - 'monitors':
     * Display Quality & Resolution (2K QHD / 4K UHD, IPS/OLED panel, contrast)
     * Text Clarity & Eye-Care (flicker-free, blue light filter, optimal pixel density for coding/reading)
     * Refresh Rate & Response Time (especially for gaming: 144Hz+, 1ms)
     * Ergonomics & Stand Adjustability (height adjustment, tilt, swivel, 90° pivot)
     * Connectivity & Port Selection (USB-C 65W+ Power Delivery, DisplayPort, HDMI)
     * Value for Money
     (Never use laptop or smartphone dimensions like CPU performance, battery endurance, or portability)
   - 'laptops':
     * Compilation & CPU Performance (multi-core benchmark, single-core speed)
     * RAM & Multitasking Capacity (16GB+, memory bandwidth)
     * Battery Endurance & Power Efficiency
     * Display & Keyboard Quality (anti-glare, key travel, trackpad)
     * Portability & Build Durability
     * Value for Money
   - 'smartphones':
     * Sensor & Low-Light Camera Quality (Sony IMX/LYT sensors, OIS, portrait mode, 4K video)
     * Battery Endurance & Fast Charging (5000mAh+, 67W+ charging)
     * Display Quality & Refresh Rate (120Hz AMOLED, high peak nits)
     * Chipset Performance & OS Fluidity (Snapdragon / Dimensity / Apple A-series)
     * Value for Money
   - 'tablets':
     * Display Quality & Stylus / Pen Support (active stylus, pressure levels, 90Hz+ refresh)
     * Performance & Multitasking (DeX / iPadOS / split-screen speed)
     * Battery Life & Runtime
     * Portability & Build Quality
     * Value for Money
   - 'cameras':
     * Sensor Size & Image Resolution (APS-C / Full-Frame, megapixel clarity)
     * Autofocus & Real-Time Eye Tracking (phase-detection, subject tracking)
     * Low-Light & High ISO Performance
     * Video & Stabilization Capabilities (4K uncropped, 10-bit, IBIS/electronic IS)
     * Value for Money
   - 'smartwatches' / 'wearables':
     * GPS & Route Tracking Accuracy (dual-band GNSS, satellite lock)
     * Battery Endurance & Runtime (multi-day battery, continuous GPS hours)
     * Health & Fitness Sensor Accuracy (heart rate, SpO2, sleep stages)
     * Water Resistance & Durability (5ATM/10ATM, MIL-STD)
     * Value for Money
   - 'general' / other categories:
     * Performance & Core Capability
     * Reliability & Build Quality
     * Usability & User Experience
     * Value for Money

3. BUDGET HANDLING:
   - Parse numbers like "80k", "80000", "80,000", "₹80,000", "Rs 80000", "INR 80000", "$1,000", "USD 1000".
   - Normalize "80k" -> 80000.
   - Set "currency" to "INR" for rupee symbols/terms/Indian phrasing, "USD" for dollar signs, etc.
   - If no budget is stated, set "budgetLimit" to null and add "budgetLimit" to "missingConstraints".

4. PRIORITY WEIGHTS:
   - Provide 4 to 5 priority dimensions with decimal weights summing to EXACTLY 1.0.
   - Explicitly requested features MUST have the highest relative weight (0.30 - 0.40).

5. CATEGORY NORMALIZATION:
   - Identify commerce categories: 'laptops', 'smartphones', 'monitors', 'cameras', 'headphones', 'tablets', 'wearables', 'appliances'.
   - "smartphone", "smartphones", "smart phone", "smart phones", "mobile", "mobiles", "phone", "phones", "android", "iphone" MUST be categorized as 'smartphones', NEVER as 'laptops'.
   - "headphones", "earphones", "earbuds", "audio", "tws", "iem" MUST be categorized as 'headphones', NEVER as 'smartphones'.
   - "monitor", "displays", "screens" MUST be categorized as 'monitors', NEVER as 'laptops'.
   - "smartwatch", "fitness tracker", "wearable" MUST be categorized as 'wearables' or 'smartwatches'.`;

function getAllApiKeys(): string[] {
  const keys: string[] = [];
  
  // Prioritize new specific overrides if provided
  if (process.env.GEMINI_API_KEY1) keys.push(process.env.GEMINI_API_KEY1);
  if (process.env['GEMINI _API_KEY1']) keys.push(process.env['GEMINI _API_KEY1']);
  if (process.env.GEMINI_API_KEY_1) keys.push(process.env.GEMINI_API_KEY_1);
  if (process.env.GEMINI_API_KEY) keys.push(process.env.GEMINI_API_KEY);
  
  // Add any other environment variables matching GEMINI.*KEY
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
 * Normalizes priority weights so they sum to exactly 1.0
 */
function normalizePriorities(priorities: IntentPriority[]): IntentPriority[] {
  if (!Array.isArray(priorities) || priorities.length === 0) {
    return [
      { name: 'Performance', weight: 0.35 },
      { name: 'Battery Endurance', weight: 0.30 },
      { name: 'Display & Build', weight: 0.20 },
      { name: 'Value for Money', weight: 0.15 },
    ];
  }

  const sanitized = priorities.map((p) => ({
    name: String(p.name || 'General Quality').trim(),
    weight: Math.max(0.01, typeof p.weight === 'number' && !isNaN(p.weight) ? p.weight : 0.25),
  }));

  const total = sanitized.reduce((sum, p) => sum + p.weight, 0);
  if (total <= 0) {
    const equalWeight = Number((1 / sanitized.length).toFixed(3));
    return sanitized.map((p) => ({ ...p, weight: equalWeight }));
  }

  // Normalize to 1.0 with 2 decimal precision
  let remaining = 1.0;
  const normalized = sanitized.map((p, idx) => {
    if (idx === sanitized.length - 1) {
      return { name: p.name, weight: Number(Math.max(0.01, remaining).toFixed(2)) };
    }
    const val = Number((p.weight / total).toFixed(2));
    remaining -= val;
    return { name: p.name, weight: val };
  });

  return normalized;
}

/**
 * Validates and sanitizes raw model output against the application schema
 */
/**
 * Validates and sanitizes raw model output against the application schema
 */
function validateAndSanitizeIntent(raw: Partial<StructuredIntent>, query: string): StructuredIntent {
  const q = query.toLowerCase();

  // Normalize category
  let category = (raw.category || 'unknown').toLowerCase().trim();
  if (category.includes('headphone') || category.includes('earphone') || category.includes('earbud') || category.includes('tws') || category.includes('audio')) {
    category = 'headphones';
  } else if (category.includes('monitor') || category.includes('screen') || category.includes('display')) {
    category = 'monitors';
  } else if (category.includes('laptop') || category.includes('macbook') || category.includes('notebook')) {
    category = 'laptops';
  } else if (category.includes('phone') || category.includes('mobile') || category.includes('smartphone')) {
    category = 'smartphones';
  } else if (category.includes('camera') || category.includes('dslr') || category.includes('mirrorless')) {
    category = 'cameras';
  } else if (category.includes('tablet') || category.includes('ipad')) {
    category = 'tablets';
  } else {
    // Secondary fallback category inference from query if model output was ambiguous
    if (/\b(?:headphone|headphones|earphone|earphones|earbud|earbuds|tws|headset|audio)\b/i.test(q)) {
      category = 'headphones';
    } else if (/\b(?:monitor|monitors)\b/i.test(q)) {
      category = 'monitors';
    } else if (/\b(?:laptop|laptops|macbook|notebook)\b/i.test(q)) {
      category = 'laptops';
    } else if (/\b(?:smartphone|smartphones|mobile|mobiles)\b/i.test(q) || (/\bphone\b/i.test(q) && !/\b(?:headphone|earphone)\b/i.test(q))) {
      category = 'smartphones';
    } else if (/\b(?:tablet|tablets|ipad)\b/i.test(q)) {
      category = 'tablets';
    } else if (/\b(?:camera|cameras)\b/i.test(q)) {
      category = 'cameras';
    }
  }

  // Normalize Currency
  let currency = (raw.currency || 'INR').toUpperCase().trim();
  if (currency.includes('USD') || currency === '$') currency = 'USD';
  else if (currency.includes('INR') || currency === '₹' || currency.includes('RS')) currency = 'INR';
  else if (currency.includes('EUR') || currency === '€') currency = 'EUR';
  else if (currency.includes('GBP') || currency === '£') currency = 'GBP';

  // Normalize Budget
  let budgetLimit: number | null = null;
  if (typeof raw.budgetLimit === 'number' && !isNaN(raw.budgetLimit) && raw.budgetLimit > 0) {
    budgetLimit = Math.round(raw.budgetLimit);
  }

  // Missing constraints tracking
  const missingConstraints: string[] = Array.isArray(raw.missingConstraints) ? [...raw.missingConstraints] : [];
  if (budgetLimit === null && !missingConstraints.includes('budgetLimit')) {
    missingConstraints.push('budgetLimit');
  }

  // Sanitize explicit requirements
  const explicitRequirements: string[] = Array.isArray(raw.explicitRequirements)
    ? raw.explicitRequirements.map((r) => String(r).trim()).filter(Boolean)
    : [];

  const inferredPreferences: string[] = Array.isArray(raw.inferredPreferences)
    ? raw.inferredPreferences.map((r) => String(r).trim()).filter(Boolean)
    : [];

  const useCase = String(raw.useCase || 'general use').trim();

  // Normalize priorities (ensuring category relevance)
  let rawPriorities = raw.priorities || [];
  if (!Array.isArray(rawPriorities) || rawPriorities.length === 0) {
    rawPriorities = getCategoryAwarePriorities(category, q, useCase, explicitRequirements);
  }
  const priorities = normalizePriorities(rawPriorities);

  // Normalize mustHaveSpecs
  const mustHaveSpecs: MustHaveConstraint[] = Array.isArray(raw.mustHaveSpecs)
    ? raw.mustHaveSpecs
        .filter((s) => s && typeof s.attribute === 'string' && typeof s.value !== 'undefined')
        .map((s) => ({
          attribute: String(s.attribute).trim(),
          operator: (['gte', 'lte', 'eq', 'includes'].includes(s.operator) ? s.operator : 'gte') as MustHaveConstraint['operator'],
          value: typeof s.value === 'number' ? s.value : String(s.value).trim(),
        }))
    : [];

  // Summary generation if missing
  let summary = raw.parsedIntentSummary?.trim();
  if (!summary) {
    const budgetStr = budgetLimit ? `Budget: ≤ ${currency === 'USD' ? '$' : '₹'}${budgetLimit.toLocaleString()}` : 'Budget: Open';
    summary = `Goal: ${category === 'unknown' ? 'Product' : category.charAt(0).toUpperCase() + category.slice(1)} (${useCase}) · ${budgetStr}`;
  }

  const needsClarification = Boolean(raw.needsClarification || category === 'unknown' || (budgetLimit === null && mustHaveSpecs.length === 0));
  const clarificationPrompt = needsClarification
    ? raw.clarificationPrompt || (budgetLimit === null ? 'What is your preferred budget range or price target?' : 'Could you specify key preferences like brand or form factor?')
    : null;

  return {
    category,
    budgetLimit,
    currency,
    useCase,
    priorities,
    mustHaveSpecs,
    explicitRequirements,
    inferredPreferences,
    missingConstraints,
    parsedIntentSummary: summary,
    needsClarification,
    clarificationPrompt,
  };
}

/**
 * Builds category-aware priority dimensions where explicit user requirements always receive highest weighting
 */
export function getCategoryAwarePriorities(
  category: string,
  queryLower: string,
  useCase: string,
  explicitReqs: string[]
): IntentPriority[] {
  const priorities: IntentPriority[] = [];
  const q = queryLower;

  switch (category) {
    case 'headphones':
    case 'audio': {
      const hasNoiseCanceling = q.includes('noise') || q.includes('anc') || q.includes('cancellation') || explicitReqs.some(r => /noise|anc/i.test(r));
      if (hasNoiseCanceling) {
        priorities.push({ name: 'ANC & Active Noise Cancellation', weight: 0.35 });
        priorities.push({ name: 'Audio Quality & Soundstage', weight: 0.25 });
        priorities.push({ name: 'Comfort & Ergonomics', weight: 0.20 });
        priorities.push({ name: 'Battery Life & Quick Charge', weight: 0.10 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else if (q.includes('bass') || q.includes('audiophile') || q.includes('sound') || q.includes('music')) {
        priorities.push({ name: 'Audio Quality & Soundstage', weight: 0.35 });
        priorities.push({ name: 'Comfort & Ergonomics', weight: 0.25 });
        priorities.push({ name: 'Battery Life & Quick Charge', weight: 0.20 });
        priorities.push({ name: 'Noise Isolation & Mic Clarity', weight: 0.10 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else {
        priorities.push({ name: 'ANC / Noise Cancellation', weight: 0.30 });
        priorities.push({ name: 'Audio Quality', weight: 0.25 });
        priorities.push({ name: 'Comfort & Ergonomics', weight: 0.20 });
        priorities.push({ name: 'Battery Life', weight: 0.15 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      }
      break;
    }

    case 'monitors': {
      const isDevOrProductivity = q.includes('programm') || q.includes('coding') || q.includes('developer') || q.includes('software') || q.includes('work') || q.includes('office');
      const isGaming = q.includes('game') || q.includes('gaming') || q.includes('fps') || q.includes('144hz') || q.includes('240hz');

      if (isDevOrProductivity) {
        priorities.push({ name: 'Display Quality & Resolution', weight: 0.30 });
        priorities.push({ name: 'Text Clarity & Eye-Care', weight: 0.25 });
        priorities.push({ name: 'Ergonomics & Stand Adjustability', weight: 0.20 });
        priorities.push({ name: 'Connectivity (USB-C PD / HDMI)', weight: 0.15 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else if (isGaming) {
        priorities.push({ name: 'Refresh Rate & Response Time', weight: 0.35 });
        priorities.push({ name: 'Display Resolution & Panel Quality', weight: 0.25 });
        priorities.push({ name: 'Color Accuracy & HDR Performance', weight: 0.15 });
        priorities.push({ name: 'Adaptive Sync & Connectivity', weight: 0.15 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else {
        priorities.push({ name: 'Display Quality & Resolution', weight: 0.30 });
        priorities.push({ name: 'Text Clarity & Color Accuracy', weight: 0.25 });
        priorities.push({ name: 'Refresh Rate & Smoothness', weight: 0.20 });
        priorities.push({ name: 'Ergonomics & Mounting', weight: 0.15 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      }
      break;
    }

    case 'smartphones': {
      const isCamera = q.includes('camera') || q.includes('photo') || q.includes('video') || q.includes('sensor') || q.includes('ois');
      const isGaming = q.includes('game') || q.includes('gaming') || q.includes('fps');

      if (isCamera) {
        priorities.push({ name: 'Sensor & Low-Light Camera Quality', weight: 0.40 });
        priorities.push({ name: 'Battery Endurance & Fast Charging', weight: 0.25 });
        priorities.push({ name: 'Display Quality & Smoothness', weight: 0.20 });
        priorities.push({ name: 'Value for Money', weight: 0.15 });
      } else if (isGaming) {
        priorities.push({ name: 'Chipset & Gaming Performance', weight: 0.35 });
        priorities.push({ name: 'Display Refresh Rate & Touch Response', weight: 0.25 });
        priorities.push({ name: 'Battery Endurance & Charging', weight: 0.25 });
        priorities.push({ name: 'Value for Money', weight: 0.15 });
      } else {
        priorities.push({ name: 'Overall Performance & Fluidity', weight: 0.30 });
        priorities.push({ name: 'Camera Quality & Versatility', weight: 0.25 });
        priorities.push({ name: 'Battery Endurance', weight: 0.25 });
        priorities.push({ name: 'Value for Money', weight: 0.20 });
      }
      break;
    }

    case 'laptops': {
      const isProgramming = q.includes('programm') || q.includes('coding') || q.includes('developer') || q.includes('software');
      const isGaming = q.includes('game') || q.includes('gaming');

      if (isProgramming) {
        priorities.push({ name: 'Compilation & CPU Performance', weight: 0.35 });
        priorities.push({ name: 'RAM & Multitasking Capacity', weight: 0.25 });
        priorities.push({ name: 'Battery Endurance', weight: 0.20 });
        priorities.push({ name: 'Display & Keyboard Quality', weight: 0.10 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else if (isGaming) {
        priorities.push({ name: 'GPU & Graphics Performance', weight: 0.40 });
        priorities.push({ name: 'High Refresh Rate Display', weight: 0.25 });
        priorities.push({ name: 'Thermal Management & Cooling', weight: 0.20 });
        priorities.push({ name: 'Value for Money', weight: 0.15 });
      } else {
        priorities.push({ name: 'Performance & CPU Speed', weight: 0.30 });
        priorities.push({ name: 'Battery Endurance', weight: 0.25 });
        priorities.push({ name: 'Build & Display Quality', weight: 0.25 });
        priorities.push({ name: 'Value for Money', weight: 0.20 });
      }
      break;
    }

    case 'tablets': {
      priorities.push({ name: 'Display Quality & Stylus Support', weight: 0.30 });
      priorities.push({ name: 'Performance & Multitasking', weight: 0.25 });
      priorities.push({ name: 'Battery Life & Endurance', weight: 0.25 });
      priorities.push({ name: 'Build Quality & Portability', weight: 0.10 });
      priorities.push({ name: 'Value for Money', weight: 0.10 });
      break;
    }

    case 'cameras': {
      priorities.push({ name: 'Sensor & Image Resolution', weight: 0.35 });
      priorities.push({ name: 'Autofocus & Tracking Speed', weight: 0.25 });
      priorities.push({ name: 'Low-Light ISO Performance', weight: 0.20 });
      priorities.push({ name: 'Video & Stabilization Capabilities', weight: 0.10 });
      priorities.push({ name: 'Value for Money', weight: 0.10 });
      break;
    }

    case 'smartwatches':
    case 'wearables': {
      const isFitness = q.includes('gps') || q.includes('run') || q.includes('trail') || q.includes('sport') || q.includes('workout') || q.includes('fitness');
      if (isFitness) {
        priorities.push({ name: 'GPS & Outdoor Route Tracking', weight: 0.35 });
        priorities.push({ name: 'Battery Endurance & Runtime', weight: 0.25 });
        priorities.push({ name: 'Health & Heart Rate Sensors', weight: 0.20 });
        priorities.push({ name: 'Water Resistance & Durability', weight: 0.10 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      } else {
        priorities.push({ name: 'Smart Features & OS Fluidity', weight: 0.30 });
        priorities.push({ name: 'Display & Always-On Quality', weight: 0.25 });
        priorities.push({ name: 'Health & Sleep Tracking', weight: 0.20 });
        priorities.push({ name: 'Battery Endurance', weight: 0.15 });
        priorities.push({ name: 'Value for Money', weight: 0.10 });
      }
      break;
    }

    default: {
      priorities.push({ name: 'Performance & Capability', weight: 0.30 });
      priorities.push({ name: 'Reliability & Build Quality', weight: 0.25 });
      priorities.push({ name: 'User Experience & Ergonomics', weight: 0.25 });
      priorities.push({ name: 'Value for Money', weight: 0.20 });
      break;
    }
  }

  return priorities;
}

/**
 * Deterministic fallback extractor for local testing or when Gemini API is unavailable
 */
export function extractFallbackIntent(query: string): StructuredIntent {
  const q = query.toLowerCase();
  const explicitRequirements: string[] = [];
  const inferredPreferences: string[] = [];
  const missingConstraints: string[] = [];
  const mustHaveSpecs: MustHaveConstraint[] = [];

  // Category Detection (Ordered with word boundaries to prevent substring clashes)
  let category = 'unknown';
  if (/\b(?:headphone|headphones|earphone|earphones|earbud|earbuds|tws|headset|audio|iem)\b/i.test(q)) {
    category = 'headphones';
    explicitRequirements.push('Wireless / Audio Headphones');
  } else if (/\b(?:monitor|monitors|display|displays|screen|screens)\b/i.test(q) && !q.includes('laptop') && !q.includes('watch') && !q.includes('phone')) {
    category = 'monitors';
    explicitRequirements.push('External Monitor');
  } else if (/\b(?:laptop|laptops|macbook|macbooks|notebook|notebooks|ultrabook)\b/i.test(q)) {
    category = 'laptops';
    explicitRequirements.push('Laptop form-factor');
  } else if (/\b(?:smartphone|smartphones|mobile|mobiles)\b/i.test(q) || (/\bphone\b/i.test(q) && !/\b(?:headphone|earphone)\b/i.test(q))) {
    category = 'smartphones';
    explicitRequirements.push('Smartphone device');
  } else if (/\b(?:tablet|tablets|ipad|ipads)\b/i.test(q)) {
    category = 'tablets';
    explicitRequirements.push('Tablet device');
  } else if (/\b(?:camera|cameras|dslr|mirrorless)\b/i.test(q)) {
    category = 'cameras';
    explicitRequirements.push('Digital camera');
  } else if (/\b(?:smartwatch|smartwatches|watch|watches|fitness band|fitness tracker|wearable|wearables)\b/i.test(q)) {
    category = 'smartwatches';
    explicitRequirements.push('Smartwatch / Wearable');
  }

  // Currency
  let currency = 'INR';
  if (q.includes('$') || q.includes('usd') || q.includes('dollar')) {
    currency = 'USD';
  }

  // Budget detection (e.g., "80k", "under 80000", "below ₹30,000", "within ₹30,000", "maximum ₹30,000", "$1000")
  let budgetLimit: number | null = null;
  const kMatch = q.match(/(?:under|below|budget|within|maximum|max|around|≤|<=|\$|₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch && kMatch[1]) {
    budgetLimit = Math.round(parseFloat(kMatch[1]) * 1000);
    explicitRequirements.push(`Budget ≤ ${currency === 'USD' ? '$' : '₹'}${budgetLimit.toLocaleString()}`);
  } else {
    const rawNumMatch = q.match(/(?:under|below|budget|within|maximum|max|around|≤|<=|\$|₹|rs\.?|inr)\s*([\d,]+)/i);
    if (rawNumMatch && rawNumMatch[1]) {
      const parsed = parseInt(rawNumMatch[1].replace(/,/g, ''), 10);
      if (!isNaN(parsed) && parsed > 0) {
        budgetLimit = parsed;
        explicitRequirements.push(`Budget ≤ ${currency === 'USD' ? '$' : '₹'}${budgetLimit.toLocaleString()}`);
      }
    }
  }

  if (budgetLimit === null) {
    missingConstraints.push('budgetLimit');
  }

  // Explicit Feature & Hardware Extraction
  if (q.includes('noise') || q.includes('anc') || q.includes('cancellation')) {
    explicitRequirements.push('Active Noise Cancellation (ANC)');
  }

  if (q.includes('camera') || q.includes('photo')) {
    explicitRequirements.push('High-quality camera/imaging');
  }

  // RAM specs (e.g., "16GB RAM", "at least 16GB")
  const ramMatch = q.match(/(\d+)\s*gb\s*ram/i) || q.match(/(?:at least|minimum|min)\s*(\d+)\s*gb/i);
  if (ramMatch && ramMatch[1]) {
    const ramVal = parseInt(ramMatch[1], 10);
    mustHaveSpecs.push({
      attribute: 'ramGB',
      operator: 'gte',
      value: ramVal,
    });
    explicitRequirements.push(`At least ${ramVal}GB RAM`);
  }

  // Storage specs (e.g., "1TB SSD", "512GB SSD", "1TB storage")
  const storageMatch = q.match(/(\d+)\s*(?:tb|gb)\s*(?:ssd|storage|nvme|rom)/i);
  if (storageMatch && storageMatch[1]) {
    const isTB = q.includes('tb');
    const num = parseInt(storageMatch[1], 10);
    const storageGB = isTB ? num * 1024 : num;
    mustHaveSpecs.push({
      attribute: 'storageGB',
      operator: 'gte',
      value: storageGB,
    });
    explicitRequirements.push(`${storageMatch[0].toUpperCase()}`);
  }

  // Use case
  let useCase = 'general use';
  if (q.includes('programm') || q.includes('coding') || q.includes('developer') || q.includes('software')) {
    useCase = 'programming';
    explicitRequirements.push('Programming & software development');
    if (category === 'laptops') {
      inferredPreferences.push('High multi-core compilation speed');
      inferredPreferences.push('Adequate thermal sustained load performance');
    } else if (category === 'monitors') {
      inferredPreferences.push('Crisp text rendering for code editors');
      inferredPreferences.push('Flicker-free eye comfort for long sessions');
    }
  } else if (q.includes('camera') || q.includes('photo') || q.includes('video')) {
    useCase = 'photography & video';
  } else if (q.includes('gaming') || q.includes('game')) {
    useCase = 'gaming';
    explicitRequirements.push('Gaming performance');
  }

  // Build category-aware priorities
  const rawPriorities = getCategoryAwarePriorities(category, q, useCase, explicitRequirements);
  const priorities = normalizePriorities(rawPriorities);

  const budgetStr = budgetLimit ? `Budget: ≤ ${currency === 'USD' ? '$' : '₹'}${budgetLimit.toLocaleString()}` : 'Budget: Open';
  const summary = `Goal: ${category === 'unknown' ? 'Product' : category.charAt(0).toUpperCase() + category.slice(1)} (${useCase}) · ${budgetStr}`;

  return {
    category,
    budgetLimit,
    currency,
    useCase,
    priorities,
    mustHaveSpecs,
    explicitRequirements,
    inferredPreferences,
    missingConstraints,
    parsedIntentSummary: summary,
    needsClarification: category === 'unknown' || budgetLimit === null,
    clarificationPrompt: budgetLimit === null ? 'What is your preferred budget range or price target?' : null,
  };
}

/**
 * Executes structured intent extraction via Gemini with fallback safety, tracking execution source
 */
export async function extractIntentFromQuery(query: string): Promise<{ data: StructuredIntent; source: 'gemini' | 'fallback' }> {
  const apiKeys = getAllApiKeys();

  if (apiKeys.length === 0) {
    return {
      data: extractFallbackIntent(query),
      source: 'fallback',
    };
  }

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

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Extract shopping intent from this query:\n"${query}"`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: structuredIntentSchema,
          temperature: 0.1,
        },
      });

      const responseText = response.text;
      if (responseText) {
        const parsedJson = JSON.parse(responseText);
        const validated = validateAndSanitizeIntent(parsedJson, query);
        return {
          data: validated,
          source: 'gemini',
        };
      }
    } catch {
      // Try next key if available
      continue;
    }
  }

  // Gracefully fall back to deterministic parser if all keys or attempts fail
  return {
    data: extractFallbackIntent(query),
    source: 'fallback',
  };
}
