// This file handles applications.controller.js logic.
import { ApiError } from '../../utils/apiError.js';
import {
  createForUser,
  deleteByIdAndUser,
  findByIdAndUser,
  listByUser,
  updateByIdAndUser
} from './applications.repository.js';
import { normalizeApplicationPayload, parseListFilters } from './applications.validators.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function assertUuid(value) {
  if (!UUID_REGEX.test(value)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Invalid id format.');
  }
}

export async function listApplications(req, res) {
  const filters = parseListFilters(req.query);
  const applications = await listByUser(req.user.id, filters);

  res.status(200).json({
    data: applications
  });
}

export async function createApplication(req, res) {
  const payload = normalizeApplicationPayload(req.body, { partial: false });
  const created = await createForUser(req.user.id, payload);

  res.status(201).json({
    data: created
  });
}

export async function getApplication(req, res) {
  assertUuid(req.params.id);
  const application = await findByIdAndUser(req.user.id, req.params.id);

  if (!application) {
    throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
  }

  res.status(200).json({
    data: application
  });
}

export async function updateApplication(req, res) {
  assertUuid(req.params.id);
  const payload = normalizeApplicationPayload(req.body, { partial: true });

  // We avoid empty update calls because they do nothing useful.
  if (!Object.keys(payload).length) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'At least one field is required for update.');
  }

  const updated = await updateByIdAndUser(req.user.id, req.params.id, payload);

  if (!updated) {
    throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
  }

  res.status(200).json({
    data: updated
  });
}

export async function deleteApplication(req, res) {
  assertUuid(req.params.id);
  const deleted = await deleteByIdAndUser(req.user.id, req.params.id);

  if (!deleted) {
    throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
  }

  res.status(204).send();
}
