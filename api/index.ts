import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { extractIntentFromQuery } from '../server/services/geminiService';
import { executeRecommendationPipeline } from '../server/services/recommendationPipelineService';

dotenv.config();

const app = express();
app.use(express.json({ limit: '100kb' }));

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'agentgrowth-api',
  });
});

// Agent intent analysis endpoint
app.post('/api/agent/intent', async (req: Request, res: Response): Promise<void> => {
  try {
    const { query } = req.body || {};
    if (typeof query !== 'string' || query.trim().length === 0) {
      res.status(400).json({
        status: 'error',
        service: 'agentgrowth-api',
        message: 'Invalid request: "query" string parameter is required.',
      });
      return;
    }

    const intentResult = await extractIntentFromQuery(query.trim());
    res.status(200).json({
      status: 'success',
      service: 'agentgrowth-api',
      source: intentResult.source,
      timestamp: new Date().toISOString(),
      intent: intentResult.data,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      service: 'agentgrowth-api',
      message: 'Failed to extract intent: ' + (error?.message || 'Unknown error'),
    });
  }
});

// Autonomous Recommendation Pipeline
app.post('/api/agent/recommend', async (req: Request, res: Response): Promise<void> => {
  try {
    const { query } = req.body || {};
    if (typeof query !== 'string' || query.trim().length === 0) {
      res.status(400).json({
        status: 'error',
        service: 'agentgrowth-api',
        message: 'Invalid request: "query" string parameter is required.',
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
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      service: 'agentgrowth-api',
      message: 'Failed to execute recommendation pipeline: ' + (error?.message || 'Unknown error'),
    });
  }
});

export default app;
