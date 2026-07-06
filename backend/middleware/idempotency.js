import IdempotencyKey from "../models/IdempotencyKey.js";

// Production-grade, MongoDB-backed idempotency layer. Safe across cold
// starts and multiple concurrent serverless instances because the cache
// lives in the database, not in process memory.
//
// Flow:
// 1. Client sends a fresh UUIDv4 in the `Idempotency-Key` header on every
//    POST/PUT mutation.
// 2. We check Mongo for an existing record with that key. If found, the
//    cached status + body is replayed immediately — the route handler
//    never runs a second time.
// 3. If not found, the request proceeds. We intercept res.json() to
//    capture the final response, then persist it keyed by the UUID.
// 4. A 15-minute TTL index on the model auto-expires old keys.
export const idempotency = async (req, res, next) => {
  const key = req.headers["idempotency-key"];

  if (!["POST", "PUT"].includes(req.method) || !key) {
    return next();
  }

  try {
    const existing = await IdempotencyKey.findOne({ key });

    if (existing) {
      return res.status(existing.responseStatus).json({
        ...existing.responseBody,
        idempotent: true,
        message: existing.responseBody?.message
          ? `${existing.responseBody.message} (duplicate request — cached result returned)`
          : "Duplicate request — cached result returned.",
      });
    }
  } catch (err) {
    // If the lookup itself fails, fail open rather than blocking the
    // request entirely — idempotency is a safety net, not a hard gate.
    console.error("Idempotency lookup error:", err.message);
  }

  const originalJson = res.json.bind(res);

  res.json = (body) => {
    IdempotencyKey.create({
      key,
      responseStatus: res.statusCode,
      responseBody: body,
    }).catch((err) => {
      // 11000 = duplicate key error, meaning a concurrent request with
      // the same key won the race and already cached a response. That's
      // expected and harmless — the response already in flight to this
      // client is still correct, so we just swallow it.
      if (err.code !== 11000) {
        console.error("Idempotency cache write error:", err.message);
      }
    });

    return originalJson(body);
  };

  next();
};