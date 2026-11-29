import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle as drizzlePg } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL!;

const isNeon = connectionString?.includes("neon.tech");

if (typeof globalThis.WebSocket !== "undefined") {
  neonConfig.webSocketConstructor = globalThis.WebSocket;
}

const globalForDb = globalThis as unknown as {
  __neonPool?: Pool;
  __pgClient?: ReturnType<typeof postgres>;
};

function createDb() {
  if (isNeon) {
    const pool = globalForDb.__neonPool ?? new Pool({ connectionString });
    if (process.env.NODE_ENV !== "production") {
      globalForDb.__neonPool = pool;
    }
    return drizzleNeon(pool, { schema });
  }

  // Disable prefetch as it is not supported for "Transaction" pool mode.
  // 15s connect timeout accommodates Neon Serverless Postgres cold-starts.
  const client =
    globalForDb.__pgClient ??
    postgres(connectionString, {
      prepare: false,
      connect_timeout: 15,
      idle_timeout: 30,
      max: 10,
    });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__pgClient = client;
  }

  return drizzlePg(client, { schema });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const db = createDb() as any;


