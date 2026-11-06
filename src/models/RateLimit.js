import mongoose from 'mongoose';

/**
 * MongoDB-backed True Sliding Window Rate Limit Schema
 * Tracks submission timestamps within the sliding window.
 * Automatically purges records 10 minutes (600s) after the most recent activity.
 */
const RateLimitSchema = new mongoose.Schema(
  {
    ip: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    timestamps: {
      type: [Date],
      default: [],
    },
    lastActive: {
      type: Date,
      default: Date.now,
      expires: 600, // MongoDB TTL index: purges 10 minutes after last activity
    },
  },
  {
    timestamps: true,
  }
);

const RateLimit =
  mongoose.models.RateLimit || mongoose.model('RateLimit', RateLimitSchema);

/**
 * True Sliding Window Rate Limiter (Atomic)
 * Checks whether an IP address is within the limit (max 3 requests per 10 minutes).
 *
 * @param {string} ip - Client IP address
 * @param {number} maxAttempts - Max allowed submissions within the window (default: 3)
 * @param {number} windowMs - Window duration in milliseconds (default: 10 minutes)
 * @returns {Promise<{ allowed: boolean, remaining: number, resetInSeconds: number }>}
 */
export async function checkRateLimit(
  ip,
  maxAttempts = 3,
  windowMs = 10 * 60 * 1000
) {
  try {
    const now = new Date();
    const cutoff = new Date(now.getTime() - windowMs);

    // 1. Ensure a base document exists for this IP (atomic upsert)
    await RateLimit.updateOne(
      { ip },
      {
        $setOnInsert: { ip, timestamps: [] },
        $set: { lastActive: now },
      },
      { upsert: true }
    );

    // 2. Atomically filter out timestamps older than the sliding window cutoff
    await RateLimit.updateOne(
      { ip },
      { $pull: { timestamps: { $lt: cutoff } } }
    );

    // 3. Atomically check and push timestamp if below maxAttempts
    // `timestamps.${maxAttempts - 1}` checks if the array already has maxAttempts elements
    const limitIndex = `timestamps.${maxAttempts - 1}`;
    const updated = await RateLimit.findOneAndUpdate(
      {
        ip,
        [limitIndex]: { $exists: false },
      },
      {
        $push: { timestamps: now },
        $set: { lastActive: now },
      },
      { new: true }
    );

    if (updated) {
      const activeCount = updated.timestamps.length;
      return {
        allowed: true,
        remaining: Math.max(0, maxAttempts - activeCount),
        resetInSeconds: Math.ceil(windowMs / 1000),
      };
    }

    // Over limit: calculate precise remaining cooldown from earliest active timestamp
    const existing = await RateLimit.findOne({ ip });
    let resetInSeconds = Math.ceil(windowMs / 1000);
    if (existing && existing.timestamps && existing.timestamps.length > 0) {
      const earliest = existing.timestamps[0];
      const expiryTime = new Date(earliest).getTime() + windowMs;
      resetInSeconds = Math.max(1, Math.ceil((expiryTime - now.getTime()) / 1000));
    }

    return {
      allowed: false,
      remaining: 0,
      resetInSeconds,
    };
  } catch (error) {
    // If rate-limiting query encounters an unexpected error, log safely and fail open
    console.error('RateLimit sliding window error (falling back to allow):', error.message);
    return { allowed: true, remaining: 1, resetInSeconds: 0 };
  }
}

export default RateLimit;
