// This file handles security.middleware.test.js logic.
import { describe, expect, it, vi } from 'vitest';
import { notFound } from './notFound.js';
import { requireJsonForWrite } from './requireJson.js';
import { sanitizeInput } from './sanitizeInput.js';

function createResponseMock() {
  return {
    statusCode: 200,
    payload: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.payload = body;
      return this;
    }
  };
}

describe('security middlewares', () => {
  it('requireJsonForWrite rejects non-JSON body on POST', () => {
    const req = {
      method: 'POST',
      headers: {
        'content-length': '10'
      },
      is: vi.fn().mockReturnValue(false)
    };
    const next = vi.fn();

    requireJsonForWrite(req, {}, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0].code).toBe('UNSUPPORTED_MEDIA_TYPE');
  });

  it('requireJsonForWrite allows GET without content type', () => {
    const req = {
      method: 'GET',
      headers: {},
      is: vi.fn()
    };
    const next = vi.fn();

    requireJsonForWrite(req, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('sanitizeInput removes dangerous keys and null bytes', () => {
    const req = {
      body: {
        name: 'A\0B',
        profile: {
          bio: 'Hello\0World',
          constructor: 'blocked'
        },
        list: ['ok\0value']
      }
    };
    const next = vi.fn();

    sanitizeInput(req, {}, next);

    expect(req.body.name).toBe('AB');
    expect(req.body.profile.bio).toBe('HelloWorld');
    expect(Object.prototype.hasOwnProperty.call(req.body.profile, 'constructor')).toBe(false);
    expect(req.body.list).toEqual(['okvalue']);
    expect(next).toHaveBeenCalledWith();
  });

  it('notFound returns 404 response body', () => {
    const res = createResponseMock();

    notFound({}, res);

    expect(res.statusCode).toBe(404);
    expect(res.payload.error.code).toBe('NOT_FOUND');
  });
});
