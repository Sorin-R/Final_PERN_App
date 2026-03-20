// This file handles dashboard.routes.js logic.
import { Router } from 'express';
import { requireAuth } from '../../middlewares/authMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { summary } from './dashboard.controller.js';

const router = Router();

router.get('/summary', requireAuth, asyncHandler(summary));

export default router;
