import { MongoClient, type Collection } from 'mongodb';
import type { StoredEvent } from './store';

/** How long records are kept: MongoDB deletes them automatically after this (TTL index). */
export const RETENTION_DAYS = 400;

const g = globalThis as typeof globalThis & { __pfAnalytics?: Promise<Collection<StoredEvent>> };

/**
 * The `events` collection in MongoDB Atlas, or null when MONGODB_URI is not set (the site then runs
 * without analytics). One client per server process, reused across requests and hot reloads.
 */
export function eventsCollection(): Promise<Collection<StoredEvent>> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  g.__pfAnalytics ??= (async () => {
    const client = await new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 15000 }).connect();
    const col = client.db(process.env.MONGODB_DB || 'portfolio').collection<StoredEvent>('events');
    await Promise.all([
      col.createIndex({ ts: 1 }, { expireAfterSeconds: RETENTION_DAYS * 86_400 }),
      col.createIndex({ type: 1, ts: 1 }),
    ]);
    return col;
  })().catch((e) => {
    g.__pfAnalytics = undefined; // try again on the next request
    throw e;
  });
  return g.__pfAnalytics;
}
