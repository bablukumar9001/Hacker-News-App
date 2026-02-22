import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { config } from './config';
import storiesRoutes from './routes/stories.routes';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

const app = express();

app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json());

// Health check
app.get('/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/stories', storiesRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
