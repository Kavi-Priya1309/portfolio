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

    // Single atomic pipeline upsert: prunes expired timestamps and pushes `now` only if below limit
    const updated = await RateLimit.findOneAndUpdate(
      { ip },
      [
        {
          $set: {
            ip,
            lastActive: now,
            activeTimestamps: {
              $filter: {
                input: { $ifNull: ['$timestamps', []] },
                as: 'ts',
                cond: { $gte: ['$$ts', cutoff] },
              },
            },
          },
        },
        {
          $set: {
            wasAllowed: { $lt: [{ $size: '$activeTimestamps' }, maxAttempts] },
            timestamps: {
              $cond: [
                { $lt: [{ $size: '$activeTimestamps' }, maxAttempts] },
                { $concatArrays: ['$activeTimestamps', [now]] },
                '$activeTimestamps',
              ],
            },
          },
        },
        { $unset: 'activeTimestamps' },
      ],
      { upsert: true, new: true }
    ).lean();

    if (updated && updated.timestamps) {
      const withinLimit = updated.timestamps.length <= maxAttempts &&
        updated.timestamps[updated.timestamps.length - 1]?.getTime?.() === now.getTime();
      if (withinLimit) {
        return {
          allowed: true,
          remaining: Math.max(0, maxAttempts - updated.timestamps.length),
          resetInSeconds: Math.ceil(windowMs / 1000),
        };
      }

      const earliest = updated.timestamps[0];
      const resetInSeconds = earliest
        ? Math.max(1, Math.ceil((new Date(earliest).getTime() + windowMs - now.getTime()) / 1000))
        : Math.ceil(windowMs / 1000);
      return {
        allowed: false,
        remaining: 0,
        resetInSeconds,
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, maxAttempts - 1),
      resetInSeconds: Math.ceil(windowMs / 1000),
    };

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
