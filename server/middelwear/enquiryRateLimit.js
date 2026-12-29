const windows = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;

module.exports = (req, res, next) => {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const current = windows.get(key);
  const entry = !current || current.resetAt <= now
    ? { count: 0, resetAt: now + WINDOW_MS }
    : current;
  entry.count += 1;
  windows.set(key, entry);
  if (windows.size > 10000) {
    for (const [ip, value] of windows) if (value.resetAt <= now) windows.delete(ip);
  }
  res.set("RateLimit-Limit", String(MAX_REQUESTS));
  res.set("RateLimit-Remaining", String(Math.max(0, MAX_REQUESTS - entry.count)));
  if (entry.count > MAX_REQUESTS) {
    res.set("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
    return res.status(429).json({ message: "Too many enquiries. Please try again in a few minutes." });
  }
  return next();
};
