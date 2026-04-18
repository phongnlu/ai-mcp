import mongoose from "mongoose";

type ConnectionCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

/**
 * Global cache to prevent multiple connections in development
 * (Next.js hot-reloads modules, so we cache on the global object)
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- global augmentation for dev cache
const globalWithMongoose = global as typeof globalThis & { _mongooseCache?: ConnectionCache };

if (!globalWithMongoose._mongooseCache) {
  globalWithMongoose._mongooseCache = { conn: null, promise: null };
}

const cache = globalWithMongoose._mongooseCache;

export async function connectDb(): Promise<typeof mongoose> {
  const uri = process.env["MONGODB_URI"];
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, {
      bufferCommands: false,
    });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

export function disconnectDb(): Promise<void> {
  cache.conn = null;
  cache.promise = null;
  return mongoose.disconnect();
}
