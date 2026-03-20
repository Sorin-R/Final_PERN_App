// This file handles app.js logic.
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFound } from './middlewares/notFound.js';
import { requireJsonForWrite } from './middlewares/requireJson.js';
import { sanitizeInput } from './middlewares/sanitizeInput.js';
import { ApiError } from './utils/apiError.js';
import authRoutes from './modules/auth/auth.routes.js';
import applicationsRoutes from './modules/applications/applications.routes.js';
import dashboardRoutes from './modules/dashboard/dashboard.routes.js';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', env.NODE_ENV === 'production' ? 1 : false);

const allowedOrigins = env.CORS_ORIGIN.split(',').map((value) => value.trim());

app.use(
  cors({
    origin(origin, callback) {
      // We allow tools like Postman (no origin) and known web origins.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new ApiError(403, 'CORS_BLOCKED', 'Origin not allowed by CORS policy.'));
    }
  })
);

app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(sanitizeInput);
app.use(requireJsonForWrite);
app.use(morgan('dev'));

const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many auth requests. Please wait a few minutes.'
    }
  }
});

const apiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many API requests. Please try again soon.'
    }
  }
});

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    data: {
      status: 'ok',
      service: 'career-switch-tracker-api'
    }
  });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/applications', apiLimiter, applicationsRoutes);
app.use('/api/dashboard', apiLimiter, dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
