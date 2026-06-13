/**
 * Standard JSON response helpers.
 * Shape: { success, message, data }
 */
export function ok(res, data = null, message = 'OK', status = 200) {
  return res.status(status).json({ success: true, message, data });
}

export function created(res, data = null, message = 'Created') {
  return ok(res, data, message, 201);
}

export function fail(res, message = 'Error', status = 400, errors = null) {
  return res.status(status).json({ success: false, message, errors });
}
