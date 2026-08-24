import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { extractIntentFromQuery } from './server/services/geminiService';
import { executeRecommendationPipeline } from './server/services/recommendationPipelineService';

// Load environment variables
dotenv.config();

// Verify GEMINI_API_KEY availability server-side only (never log the actual key)
const isGeminiConfigured = Boolean(process.env.GEMINI_API_KEY);
console.log(`[AgentGrowth Server] Gemini API Key configured: ${isGeminiConfigured ? 'YES (Present server-side)' : 'NO (Missing)'}`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security & Body parsing middlewares
  app.use(express.json({ limit: '100kb' }));

  // ==========================================
  // API Routes (Mounted BEFORE Vite / Static)
  // ==========================================

  // 1. Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      service: 'agentgrowth-api',
    });
  });

  // 2. Agent intent analysis endpoint (Gemini Intent Extraction Engine)
  app.post('/api/agent/intent', async (req: Request, res: Response): Promise<void> => {
    try {
      const { query } = req.body || {};

      // Validate query existence and type
      if (typeof query !== 'string') {
        res.status(400).json({
          status: 'error',
          service: 'agentgrowth-api',
          timestamp: new Date().toISOString(),
          message: 'Invalid request: "query" string parameter is required.',
        });
        return;
      }

      const trimmedQuery = query.trim();

      // Validate query non-empty
      if (trimmedQuery.length === 0) {
        res.status(400).json({
          status: 'error',
          service: 'agentgrowth-api',
          timestamp: new Date().toISOString(),
          message: 'Invalid request: "query" must not be empty.',
        });
        return;
      }

      // Validate max length constraint
      if (trimmedQuery.length > 1000) {
        res.status(400).json({
          status: 'error',
          service: 'agentgrowth-api',
          timestamp: new Date().toISOString(),
          message: 'Invalid request: "query" length exceeds 1000 characters limit.',
        });
        return;
      }

      // Execute Gemini structured intent extraction
      const { data: structuredIntent, source } = await extractIntentFromQuery(trimmedQuery);

      // Return structured response
      res.status(200).json({
        status: 'success',
        service: 'agentgrowth-api',
        source,
        timestamp: new Date().toISOString(),
        data: structuredIntent,
      });
    } catch (err) {
      console.error('[AgentGrowth Intent Extraction Error]:', (err as Error).message);
      res.status(500).json({
        status: 'error',
        service: 'agentgrowth-api',
        timestamp: new Date().toISOString(),
        message: 'Failed to process intent analysis. Please try again.',
      });
    }
  });

  // 3. Full Autonomous Recommendation Pipeline endpoint:
  // User -> Gemini -> Shopping Intent -> Product Search -> External Sources -> Constraint Filtering -> Evaluation -> Real Recommendations
  app.post('/api/agent/recommend', async (req: Request, res: Response): Promise<void> => {
    try {
      const { query } = req.body || {};
      if (typeof query !== 'string' || query.trim().length === 0) {
        res.status(400).json({
          status: 'error',
          service: 'agentgrowth-api',
          timestamp: new Date().toISOString(),
          message: 'Invalid request: non-empty "query" parameter is required.',
        });
        return;
      }

      const result = await executeRecommendationPipeline(query.trim());
      res.status(200).json({
        status: 'success',
        service: 'agentgrowth-api',
        source: result.source,
        grounded: result.grounded,
        searchQueries: result.searchQueries,
        sources: result.sources || result.pipeline?.groundingSources,
        timestamp: new Date().toISOString(),
        pipeline: result.pipeline,
        products: result.products,
      });
    } catch (err) {
      console.error('[AgentGrowth Recommendation Pipeline Error]:', (err as Error).message);
      res.status(500).json({
        status: 'error',
        service: 'agentgrowth-api',
        timestamp: new Date().toISOString(),
        message: 'Failed to execute recommendation pipeline. Please try again.',
      });
    }
  });

  // Global API error handler
  app.use('/api', (err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[AgentGrowth API Error]:', err.message);
    res.status(500).json({
      status: 'error',
      service: 'agentgrowth-api',
      message: 'Internal server error processing agent request.',
    });
  });

  // ==========================================
  // Vite Middleware (Dev) or Static Assets (Prod)
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind to 0.0.0.0:3000
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AgentGrowth Server] Running on http://0.0.0.0:${PORT} (Node ENV: ${process.env.NODE_ENV || 'development'})`);
  });
}

startServer().catch((error) => {
  console.error('[AgentGrowth Server Startup Error]:', error);
  process.exit(1);
});
