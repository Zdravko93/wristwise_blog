const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 3;

const requests = new Map();

export function checkRateLimit(identifier) {
  const now = Date.now();

  const existing = requests.get(identifier);

  // First request, or previous window has expired
  if (!existing || now - existing.startTime >= WINDOW_MS) {
    requests.set(identifier, {
      startTime: now,
      count: 1,
    });

    return {
      success: true,
      remaining: MAX_REQUESTS - 1,
    };
  }

  // Limit has been reached
  if (existing.count >= MAX_REQUESTS) {
    return {
      success: false,
      remaining: 0,
    };
  }

  // Allow another request
  existing.count += 1;

  return {
    success: true,
    remaining: MAX_REQUESTS - existing.count,
  };
}
