// Provided utility. Times are milliseconds; clock can be replaced in tests.
export function createLimiter({ limit = 10, windowMs = 120000, now = Date.now } = {}) {
  const users = new Map();
  return {
    allow(userId) {
      const time = now();
      const recent = (users.get(userId) ?? []).filter(t => t > time - windowMs);
      if (recent.length >= limit) { users.set(userId, recent); return false; }
      recent.push(time);
      users.set(userId, recent);
      return true;
    },
  };
}
