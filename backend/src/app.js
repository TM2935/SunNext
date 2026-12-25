import cors from 'cors';
import express from 'express';
import { errorHandler, notFound } from './middleware/errors.js';
import health from './routes/health.js';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:4200' }));
app.use(express.json());
app.use('/api/health', health);
app.use(notFound);
app.use(errorHandler);
export default app;
