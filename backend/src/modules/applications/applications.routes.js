// This file handles applications.routes.js logic.
import { Router } from 'express';
import { requireAuth } from '../../middlewares/authMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import {
  createApplication,
  deleteApplication,
  getApplication,
  listApplications,
  updateApplication
} from './applications.controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(listApplications));
router.post('/', asyncHandler(createApplication));
router.get('/:id', asyncHandler(getApplication));
router.put('/:id', asyncHandler(updateApplication));
router.delete('/:id', asyncHandler(deleteApplication));

export default router;
