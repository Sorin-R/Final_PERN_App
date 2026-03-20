// This file handles auth.controller.test.js logic.
import { describe, expect, it } from 'vitest';
import { login, register } from './auth.controller.js';

describe('auth.controller validation', () => {
  it('register rejects unknown fields', async () => {
    const req = {
      body: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'secret123',
        role: 'admin'
      }
    };

    await expect(register(req, {})).rejects.toMatchObject({
      code: 'VALIDATION_ERROR'
    });
  });

  it('register rejects weak password without numbers', async () => {
    const req = {
      body: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password'
      }
    };

    await expect(register(req, {})).rejects.toMatchObject({
      code: 'VALIDATION_ERROR'
    });
  });

  it('login rejects invalid email format', async () => {
    const req = {
      body: {
        email: 'invalid-email',
        password: 'secret123'
      }
    };

    await expect(login(req, {})).rejects.toMatchObject({
      code: 'VALIDATION_ERROR'
    });
  });
});
