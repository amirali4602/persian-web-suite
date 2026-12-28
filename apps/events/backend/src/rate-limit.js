export function createRateLimiter({ maxRequests = 20, windowMs = 60_000 } = {}) {
  const max = Number.isSafeInteger(maxRequests) && maxRequests > 0 ? maxRequests : 20;
  const duration = Number.isSafeInteger(windowMs) && windowMs > 0 ? windowMs : 60_000;
  const buckets = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) bucket = { count: 0, resetAt: now + duration };
    bucket.count += 1;
    buckets.set(key, bucket);

    if (buckets.size > 4096) {
      for (const [address, entry] of buckets) {
        if (entry.resetAt <= now) buckets.delete(address);
      }
      while (buckets.size > 4096) buckets.delete(buckets.keys().next().value);
    }

    const remaining = Math.max(0, max - bucket.count);
    const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    res.setHeader("RateLimit-Limit", String(max));
    res.setHeader("RateLimit-Remaining", String(remaining));
    res.setHeader("RateLimit-Reset", String(retryAfter));

    if (bucket.count > max) {
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error: "RATE_LIMITED",
        message: "تعداد درخواست‌ها بیش از حد مجاز است؛ کمی بعد دوباره تلاش کنید."
      });
    }
    return next();
  };
}
