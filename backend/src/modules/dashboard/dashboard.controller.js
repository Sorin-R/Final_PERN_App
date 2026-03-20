// This file handles dashboard.controller.js logic.
import { getDashboardSummary } from './dashboard.repository.js';

export async function summary(req, res) {
  const data = await getDashboardSummary(req.user.id);

  res.status(200).json({
    data
  });
}
