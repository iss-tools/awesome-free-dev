---
title: "Open-Source npm Caching Packages & Multi-Backend Selection Guide (Memory / File / SQLite / PostgreSQL / MySQL)"
description: "A comprehensive guide to open-source Node.js caching packages (lru-cache, cacache, Keyv, Cacheable, cache-manager, BentoCache, Unstorage), comparing solutions that switch seamlessly across Memory, File, SQLite, PostgreSQL, and MySQL—with code examples, serialization & fail-open pitfalls, SQL tuning, observability, and a framework/ORM selection matrix."
pubDate: 2026-12-04
category: "Architecture & Engineering"
tags: ["Caching", "npm", "Node.js", "Keyv", "BentoCache", "Unstorage", "PostgreSQL", "SQLite"]
---

# Open-Source npm Caching Packages & Multi-Backend Selection Guide (Memory / File / SQLite / PostgreSQL / MySQL)

> [中文](../../zh/posts/npm-multi-backend-cache-guide.md) | **English**

Caching requirements in Node.js and full-stack TypeScript projects evolve as systems scale: local development and CI tests start with **Memory** or **File / SQLite**, single-node production may use **SQLite / PostgreSQL / MySQL**, and multi-instance production graduates to **L1 Memory + L2 Redis / SQL multi-tier caching**. Tightly coupling application code to one storage backend makes those transitions expensive.

This guide maps the open-source npm caching ecosystem and provides an in-depth comparison of libraries that support seamless switching across **Memory, File, SQLite, PostgreSQL, and MySQL**—specifically [**Keyv**](https://github.com/jaredwray/keyv), [**Cacheable**](https://github.com/jaredwray/cacheable) / [**cache-manager**](https://github.com/jaredwray/cache-manager), [**BentoCache**](https://github.com/Julien-R44/bentocache), and [**Unstorage**](https://github.com/unjs/unstorage)—alongside code examples, six critical production pitfalls (including serialization and fail-open timeouts), SQL database tuning, cache observability, and a framework/ORM-specific selection matrix.

```mermaid
flowchart TD
    START["Node.js Cache Selection"] --> SCOPE{"Primary Requirement?"}
    SCOPE -->|"In-memory only"| MEM["lru-cache / quick-lru / node-cache"]
    SCOPE -->|"Local disk / build artifacts only"| DISK["cacache / flat-cache"]
    SCOPE -->|"Self-hosted npm registry cache proxy"| REG["Verdaccio"]
    SCOPE -->|"Multi-backend switching (Memory / File / SQLite / PG / MySQL)"| MULTI{"Architecture & Stack?"}

    MULTI -->|"Minimal unified API / URI switching"| KEYV["Keyv + @keyv/*"]
    MULTI -->|"NestJS or lightweight L1+L2 caching"| CM["cache-manager (v6+) / Cacheable + @keyv/*"]
    MULTI -->|"High-concurrency backend (Stampede / Tags / SWR / Auto-prune)"| BENTO["BentoCache (L1 + L2 + Bus)"]
    MULTI -->|"Nuxt / Nitro / Edge / Serverless multi-runtime"| UN["Unstorage + db0"]
```

---

## 1. Landscape of Open-Source npm Caching Packages

Before choosing a multi-backend abstraction, confirm which category fits your actual scope:

### 1. In-Memory Caching (Lightweight & Fast)
* [**`lru-cache`**](https://github.com/isaacs/node-lru-cache) (ISC): The standard Node.js in-memory LRU cache (maintained by the creator of npm). Supports LRU eviction, TTL, entry/byte-size limits, and `fetchMethod` for single-process stampede protection.
* [**`quick-lru`**](https://github.com/sindresorhus/quick-lru) (MIT): Zero-dependency, minimal footprint, works in both Node.js and browsers.
* [**`node-cache`**](https://github.com/node-cache/node-cache) (MIT): Redis-like in-memory API with TTL and expiration event callbacks.

### 2. Multi-Backend & Multi-Tier Caching (Memory / File / SQL / Redis)
* [**`keyv`**](https://github.com/jaredwray/keyv) (MIT): Unified Key-Value + TTL abstraction with official `@keyv/*` adapters for memory, filesystem, SQLite, PostgreSQL, MySQL, Redis, MongoDB, and more.
* [**`cacheable`**](https://github.com/jaredwray/cacheable) / [**`cache-manager`**](https://github.com/jaredwray/cache-manager) (MIT): Maintained in the same ecosystem as `keyv`; adds L1 memory + L2 persistent multi-tier caching, non-blocking writes, and `wrap()` memoization on top of `keyv`.
* [**`bentocache`**](https://github.com/Julien-R44/bentocache) (MIT): Full-featured modern multi-tier cache library (from the AdonisJS ecosystem) with native L1+L2, stampede protection, grace periods (SWR), tag-based invalidation, soft/hard timeout fallback, and multi-node bus synchronization.
* [**`unstorage`**](https://github.com/unjs/unstorage) (MIT): Universal KV storage layer by UnJS / Nuxt with 30+ drivers and first-class Edge/Serverless runtime compatibility.

### 3. Disk & Content-Addressable Caching
* [**`cacache`**](https://github.com/npm/cacache) (ISC): Content-addressable disk cache used internally by the npm CLI; concurrency-safe with integrity verification, ideal for large files and build artifacts.
* [**`flat-cache`**](https://github.com/jaredwray/flat-cache) (MIT): Simple JSON file persistence for lightweight CLI tools.

### 4. Note: Caching npm Packages Themselves
If you need an internal proxy cache for `npm install` artifacts rather than application data caching, use [**Verdaccio**](https://github.com/verdaccio/verdaccio) (MIT)—the standard lightweight open-source npm private registry and caching proxy.

---

## 2. Deep Comparison of Multi-Backend Caching Solutions

### 1. Design Philosophy in One Line
* **`keyv` (+ `cacheable` / `cache-manager`)**: **The universal adapter standard.** `keyv` normalizes KV + TTL across backends; layer `cacheable` or `cache-manager` when you need L1+L2 caching or request coalescing.
* **`bentocache`**: **Enterprise-grade multi-tier caching framework.** Built for high-concurrency Node.js backends with built-in L1+L2, stampede locks, SWR grace periods, tags, timeout fail-open, multi-node L1 sync, and scheduled SQL pruning.
* **`unstorage`**: **Filesystem-like universal KV layer.** Optimized for cross-runtime portability (Node / Edge / Cloudflare / Deno / Bun) and path-prefix mounting (`mount`), rather than advanced cache-invalidation patterns.

### 2. Backend Driver & Adapter Matrix

| Storage Backend | `keyv` Ecosystem | `bentocache` | `unstorage` |
| :--- | :--- | :--- | :--- |
| **Memory** | Built-in `Map` (pair with `lru-cache` / `CacheableMemory` for bounds) | Built-in `memoryDriver` (LRU & max size) | Built-in `memory` |
| **File** | `@keyv/fs` (official) or `keyv-file` | Built-in `bentocache/drivers/file` | Built-in `fs` / `fs-lite` |
| **SQLite** | `@keyv/sqlite` | `knexDriver` / `kyselyDriver` | `db0` driver (`sqlite` / `better-sqlite3`) |
| **PostgreSQL** | `@keyv/postgres` | `knexDriver` / `kyselyDriver` | `db0` driver (`postgresql`) |
| **MySQL** | `@keyv/mysql` | `knexDriver` / `kyselyDriver` | `db0` driver (`mysql2`) |
| **Other Popular Drivers** | `@keyv/redis`, `@keyv/mongo`, `@keyv/memcache`, `@keyv/etcd` | `redisDriver`, `upstashDriver`, `dynamodbDriver`, `orchidDriver` | `redis`, `mongodb`, `cloudflare-kv`, `vercel-kv`, `s3` (30+ total) |

### 3. Engineering Capability Matrix

| Capability | `keyv` (Standalone) | `keyv` + `cacheable` / `cache-manager` | `bentocache` | `unstorage` |
| :--- | :--- | :--- | :--- | :--- |
| **License** | MIT | MIT | MIT | MIT |
| **TTL Handling** | **Consistent** (embedded expiration timestamp across all stores) | Consistent | **Consistent & expressive** (human-readable `'10m'`, `'2h'`) | **Driver-dependent** (`fs`/`db0` may not auto-expire natively) |
| **SQL / File Expiration Pruning** | Lazy deletion on read; unread expired rows remain | Same as left | Built-in `pruneInterval` **background pruning** | Manual cleanup required |
| **Multi-Tier (L1 + L2)** | ❌ | ✅ (L1 memory + L2 persistent, non-blocking option) | ✅ (Native first-class feature) | ❌ (Prefix `mount`, not tiered L1/L2) |
| **Stampede Protection** | ❌ | ⚠️ (`wrap` coalesces in-process concurrent calls) | ✅ (`getOrSet` native in-memory lock) | ❌ |
| **Grace Period / SWR** | ❌ | ⚠️ (`cache-manager` supports `refreshThreshold`) | ✅ (`grace` + `graceBackoff` for fallback on DB outage) | ❌ |
| **Tag-Based Invalidation** | ❌ | ❌ | ✅ (Native `tags` bulk invalidation) | ❌ (Simulated via prefix `getKeys('prefix:')`) |
| **L2 Timeout & Fail-Open** | Manual `try/catch` + `error` listener | Manual or via hooks | ✅ (Native soft/hard `timeouts` + `suppressL2Errors`) | Manual |
| **Multi-Instance L1 Sync** | ❌ | Manual Redis pub/sub | ✅ (Native Bus invalidation across nodes) | ❌ |
| **TypeScript DX** | Good | Good | **Excellent** | **Excellent** |
| **Edge / Serverless Support** | Node.js-focused | Node.js-focused | Node.js-focused | **Best-in-class** (Node / CF Workers / Vercel / Deno / Bun) |

---

## 3. Side-by-Side Code Examples

### 1. `keyv`: Switch Backends via Adapter / Environment Variable
```ts
import Keyv from 'keyv';
import KeyvFs from '@keyv/fs';
import KeyvSqlite from '@keyv/sqlite';
import KeyvPostgres from '@keyv/postgres';
import KeyvMysql from '@keyv/mysql';

function createStore(driver: 'memory' | 'file' | 'sqlite' | 'postgres' | 'mysql') {
  switch (driver) {
    case 'file':
      return new Keyv({ store: new KeyvFs({ uri: 'file://./.cache' }) });
    case 'sqlite':
      return new Keyv({ store: new KeyvSqlite('sqlite://./cache.sqlite') });
    case 'postgres':
      return new Keyv({ store: new KeyvPostgres(process.env.DATABASE_URL!) });
    case 'mysql':
      return new Keyv({ store: new KeyvMysql(process.env.MYSQL_URL!) });
    default:
      return new Keyv(); // In-memory default
  }
}

const cache = createStore((process.env.CACHE_DRIVER as any) ?? 'memory');

// Always attach an error listener so transient DB disconnects don't crash Node.js
cache.on('error', (err) => console.error('[Keyv Error]', err));

await cache.set('user:42', { name: 'Alice' }, 60_000); // 60s TTL
const user = await cache.get('user:42');
```

### 2. `cache-manager` (v6+) + `CacheableMemory` + `@keyv/*`: Lightweight L1 + L2 Caching
```ts
import { createCache } from 'cache-manager';
import { CacheableMemory } from 'cacheable';
import Keyv from 'keyv';
import KeyvPostgres from '@keyv/postgres';
// Swap with @keyv/sqlite, @keyv/mysql, or @keyv/fs as needed

const l1Memory = new Keyv({
  store: new CacheableMemory({ ttl: 60_000, lruSize: 5_000 }),
});

const l2Postgres = new Keyv({
  store: new KeyvPostgres(process.env.DATABASE_URL!),
});
l2Postgres.on('error', (err) => console.error('[L2 Error]', err));

const cache = createCache({
  stores: [l1Memory, l2Postgres],
  nonBlocking: true, // Avoid blocking responses on L2 writes
});

// wrap() provides in-process concurrent fetch coalescing
const user = await cache.wrap(
  'user:42',
  async () => fetchUserFromDb(42),
  60_000
);
```

> [!WARNING]
> **NestJS / `cache-manager` v5 → v6 Breaking Change**: `cache-manager` v6 was refactored around `keyv` adapters. Legacy store packages (such as `cache-manager-redis-store` or `cache-manager-fs-hash`) are no longer compatible. When following older NestJS tutorials for `@nestjs/cache-manager`, verify the major version (also note that v6 returns `null` on cache miss, whereas v7 changed back to `undefined`).

### 3. `bentocache`: L1 Memory + L2 (File / SQL) + Stampede Lock + Tags + Fail-Open
```ts
import knex from 'knex';
import { BentoCache, bentostore } from 'bentocache';
import { memoryDriver } from 'bentocache/drivers/memory';
import { fileDriver } from 'bentocache/drivers/file';
import { knexDriver } from 'bentocache/drivers/knex';

// Switch between PostgreSQL ('pg'), MySQL ('mysql2'), and SQLite ('sqlite3')
const db = knex({
  client: 'pg',
  connection: process.env.DATABASE_URL,
});

const bento = new BentoCache({
  default: (process.env.CACHE_STORE as 'memory' | 'file' | 'sql') ?? 'memory',
  stores: {
    memory: bentostore().useL1Layer(memoryDriver({ maxSize: 10_000 })),
    file: bentostore()
      .useL1Layer(memoryDriver({ maxSize: 10_000 }))
      .useL2Layer(fileDriver({ directory: './tmp/cache' })),
    sql: bentostore()
      .useL1Layer(memoryDriver({ maxSize: 10_000 }))
      .useL2Layer(
        knexDriver({
          connection: db,
          tableName: 'bentocache',
          autoCreateTable: true,
          pruneInterval: '1h', // Scheduled cleanup of expired rows
        })
      ),
  },
});

// Stampede protection + SWR grace period + tags + timeout fail-open
const user = await bento.getOrSet({
  key: 'user:42',
  ttl: '10m',
  grace: '6h',
  tags: ['users', 'user:42'],
  timeout: '500ms',       // Soft timeout: serve graced value immediately if available
  hardTimeout: '2s',      // Hard timeout: bound worst-case latency
  suppressL2Errors: true, // Fail-open if L2 is unreachable
  factory: async () => fetchUserFromDb(42),
});

// Invalidate all entries associated with a tag
await bento.deleteByTag({ tags: ['user:42'] });
```

### 4. `unstorage`: Prefix-Mounted Backends (Including `db0` SQL)
```ts
import { createStorage } from 'unstorage';
import memoryDriver from 'unstorage/drivers/memory';
import fsDriver from 'unstorage/drivers/fs-lite';
import dbDriver from 'unstorage/drivers/db0';
import { createDatabase } from 'db0';
import sqlite from 'db0/connectors/better-sqlite3';
// PostgreSQL: import postgresql from 'db0/connectors/postgresql'
// MySQL:      import mysql from 'db0/connectors/mysql2'

const database = createDatabase(sqlite({ name: './cache.sqlite' }));

const storage = createStorage({
  driver: memoryDriver(),
});

storage.mount('local', fsDriver({ base: './.cache' }));
storage.mount('sql', dbDriver({ database, tableName: 'kv_cache' }));

await storage.setItem('sql:user:42', { name: 'Alice' });
const user = await storage.getItem('sql:user:42');
```

---

## 4. Six Production Pitfalls to Watch Out For

### 1. SQL Connection Pool Reuse
* **`keyv`** creates its own dedicated database connection per adapter. This cleanly decouples cache tables from your ORM schema, but consumes additional connections on tight PostgreSQL/MySQL pool limits.
* **`bentocache`** integrates via Knex / Kysely / Lucid, allowing you to share your existing connection pool and auto-create the cache table (`autoCreateTable: true`), at the cost of having Knex or Kysely in your dependency tree.

### 2. "Zombie" Expired Rows in SQL and File Backends
Unlike Redis, **SQLite, PostgreSQL, MySQL, and local files do not auto-evict expired entries**:
* With **`keyv`**, expiration is checked lazily on `get()`. Keys written once and never read again will accumulate in your SQL table or cache directory unless you run a periodic cleanup job.
* With **`bentocache`**, SQL drivers support `pruneInterval` out of the box to delete expired rows automatically.

### 3. Cache Stampedes & Cache Penetration (`null` vs `undefined`)
* **Cache Stampede**: When a hot key expires under heavy traffic, plain `get/set` calls in `keyv` or `unstorage` let every concurrent miss hit the database. Use `bentocache.getOrSet()` or `cache-manager.wrap()` to coalesce fetches.
* **Cache Penetration**: Repeated queries for non-existent IDs bypass the cache if misses aren't recorded. Distinguish between **`undefined` (cache miss)** and **`null` (cached empty result)**—explicitly returning `null` with a short TTL (e.g., 30s–60s) protects the database from penetration.

### 4. Serialization Drift & Reference Mutation Across Backends
Switching from Memory to File/SQL introduces subtle behavioral differences:
* **Non-JSON types**: In-memory caches preserve `Date`, `Map`, `Set`, `BigInt`, and `Buffer` verbatim. Once serialized to JSON for File/SQL, `Date` becomes an ISO string and `BigInt` throws a `TypeError`. Use [`superjson`](https://github.com/flightcontrolhq/superjson) or custom `serialize`/`deserialize` hooks to keep behavior identical across drivers, and consider compression (`@keyv/compress-gzip` / `lz4`) for large payloads.
* **Reference mutation**: In-memory stores return the same object reference by default—mutating `user.roles.push('admin')` corrupts the cached entry, whereas File/SQL always deserializes a fresh copy. Treat cached values as immutable or enable cloning on the memory tier.

### 5. Fail-Open Degradation & Timeouts
Caching is an optimization layer—an L2 outage must never take down your core API:
* **`keyv`**: Always attach `cache.on('error', handler)` to prevent unhandled `EventEmitter` errors from crashing the Node.js process.
* **`bentocache`**: Configure `suppressL2Errors: true` with `timeout` (soft) and `hardTimeout` (hard) so slow or failing L2 stores degrade cleanly to source fetches or graced values.

### 6. Unbounded In-Memory Growth (OOM Risk)
* Standalone `keyv` defaults to a plain JS `Map` with **no max entry or memory bound**. Always pair it with `lru-cache` or `CacheableMemory` in long-running servers, or use `bentocache`'s bounded `memoryDriver`.

---

## 5. SQL Database Tuning & When to Graduate to Redis

When using a relational database as your L2 cache backend, a few database-specific settings make a major difference:

### 1. SQLite Tuning
* **Enable WAL mode**: Run `PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL;` on startup so concurrent reads are not blocked by cache writes.
* **Scaling limit**: Great for single-node Docker / VPS / desktop apps, but avoid sharing a single SQLite file across multiple containers over network volumes.

### 2. PostgreSQL Tuning
* **Use an `UNLOGGED TABLE`**: Cache entries can be safely rebuilt after a crash. Creating the cache table as `CREATE UNLOGGED TABLE ...` bypasses WAL logging, dramatically improving write throughput and reducing disk I/O.
* **Tune `autovacuum` against table bloat**: Frequent `UPSERT` and `DELETE` operations generate dead tuples under PostgreSQL MVCC. Lower `autovacuum_vacuum_scale_factor` (e.g., `0.05`) on the cache table to prevent bloat.

### 3. MySQL Tuning
* **Index the expiration column**: Ensure `expires_at` / `expire` is indexed so scheduled pruning (`DELETE FROM cache WHERE expires_at < NOW()`) does not trigger full table scans or gap-lock contention.
* **Column sizing**: Use `MEDIUMTEXT` (16MB) instead of `TEXT` (64KB) if caching large serialized payloads.

### 4. When to Migrate from SQL to Redis / Valkey
SQL caching shines because it requires **zero extra infrastructure**. Consider switching your driver to Redis / Valkey once you hit any of these thresholds:
* Sustained cache write QPS exceeds **500–1,000 req/s** and competes with primary application queries for DB CPU/connections.
* You scale to **multiple app instances** and need real-time **L1 memory bus invalidation** (via Redis Pub/Sub).
* You need native Redis data structures (sorted sets, atomic rate-limiting counters, distributed locks).

---

## 6. Cache Observability & Zero-Dependency CI Testing

### 1. Monitoring Hit Rates & Latency
Track **L1 hit rate, L2 hit rate, factory latency, and L2 error rate** after deployment:
* **`bentocache`**: Provides lifecycle events and an official Prometheus plugin (`@bentocache/prometheus`) exporting `bentocache_hits_total`, `bentocache_misses_total`, and `bentocache_graced_hits_total`.
* **`cacheable` / `keyv`**: `cacheable` exposes built-in `stats` (`hits`, `misses`, `sets`, `deletes`), and `keyv` supports hooks for custom metrics.
* For self-hosted Prometheus / OpenTelemetry stacks, see our companion guide: [Open-Source Observability Platforms & Lightweight npm Packages Guide](./open-source-observability-guide.md).

### 2. Zero-Dependency Testing in CI
A major payoff of multi-backend abstractions is keeping unit tests fast and container-free:
* **Production**: `CACHE_STORE=sql` (or `redis`)
* **Local dev**: `CACHE_STORE=sqlite` or `file`
* **Unit tests / CI**: `CACHE_STORE=memory` (or SQLite `:memory:` when you explicitly want to test SQL driver behavior with millisecond startup and full test isolation)

---

## 7. Selection Guide by Tech Stack & ORM

### 1. NestJS
* **Recommended**: `@nestjs/cache-manager` + `cache-manager` (v6+) + `@keyv/*`
* **Why**: First-class NestJS DI and decorator integration (`@UseInterceptors(CacheInterceptor)`, `@CacheKey()`, `@CacheTTL()`). Swap `@keyv/*` stores via `CacheModule.registerAsync()`, or pass an array of stores for L1+L2 caching.
* **When to pick `bentocache`**: When you need **tag-based invalidation** or **multi-instance L1 bus synchronization**—wrap `bentocache` in a global NestJS module.

### 2. Express / Fastify / Koa / Hono (Standalone Node.js Backends)
* **Mid-to-large backends → `bentocache`**: Solves L1+L2, stampedes, grace periods, tags, fail-open timeouts, and SQL pruning in one cohesive package; switch stores via `default: process.env.CACHE_STORE`.
* **Lightweight APIs / microservices → `keyv` or `cacheable`**: Minimal boilerplate; switch backends with a single `CACHE_URL` env var without pulling in Knex/Kysely.

### 3. Nuxt / Nitro
* **Recommended**: Built-in **`unstorage`** (`useStorage()`)
* **Why**: Nitro layers `defineCachedEventHandler` and `defineCachedFunction` on top of `unstorage`, automatically providing `maxAge` (TTL) and `swr`. Configure `memory`, `fs`, `db0` (SQLite/PG/MySQL), or `redis` directly in `nuxt.config.ts` under `nitro.storage`.

### 4. Next.js (App Router / Full-Stack)
Choose based on deployment runtime:
* **Self-hosted long-running Node.js (Docker / VPS / K8s)**:
  * Use **`bentocache`** or **`cacheable` + `@keyv/*`** for application caching (attach the singleton to `globalThis` in dev mode to avoid leaking connections on HMR).
  * Wire `keyv` or `bentocache` into Next.js `cacheHandler` for shared ISR/page caching.
* **Serverless / Edge (Vercel / Cloudflare Workers)**:
  * Use **`unstorage`** (Cloudflare KV / Upstash / HTTP / PostgreSQL) or `bentocache` with Upstash/Redis.

> [!WARNING]
> **Edge / Serverless Runtime Caveat**: Ephemeral serverless invocations lose in-memory state on cold starts, and Edge runtimes (Cloudflare Workers / Vercel Edge) do not expose Node.js `fs`. **Never enable File or local SQLite drivers in Edge environments.**

### 5. AdonisJS
* **Recommended**: **`@adonisjs/cache`**—first-party wrapper around `bentocache` that reuses AdonisJS Lucid database connections for SQLite, PostgreSQL, and MySQL.

### 6. Pairing with Your Existing ORM
* **Using Knex / Kysely / Lucid**: Pick **`bentocache`** to reuse your existing connection pool directly.
* **Using Prisma / Drizzle / TypeORM**:
  * **Decoupled & simple**: Use **`keyv` + `@keyv/sqlite` / `@keyv/postgres` / `@keyv/mysql`** with a dedicated connection so your ORM schema and migrations stay untouched.
  * **Shared pool + advanced features**: Wrap your underlying `pg.Pool` / `mysql2` / `better-sqlite3` client in Kysely and pass it to **`bentocache`**.

### 7. CLI Tools & Desktop Apps (Electron / Tauri)
* **Recommended**: **`keyv` + `@keyv/sqlite` / `@keyv/fs`** for structured KV persistence, or **`cacache`** for large binary/build artifacts.

---

## 8. Quick Reference Summary

| Stack / Scenario | Recommended Package | Key Reason |
| :--- | :--- | :--- |
| **NestJS** | `@nestjs/cache-manager` + `@keyv/*` | Native DI & decorator support |
| **Express / Fastify / Hono (Full Backend)** | `bentocache` | Complete L1+L2, stampede lock, tags, SWR, fail-open, SQL pruning |
| **Express / Fastify / Hono (Lightweight)** | `keyv` / `cacheable` + `@keyv/*` | URI-based switching, minimal dependencies |
| **Nuxt / Nitro** | Built-in `unstorage` + `db0` | Native integration with Nitro TTL & SWR |
| **Next.js (Self-Hosted Docker)** | `bentocache` or `cacheable` + `@keyv/*` | Full Memory/File/SQL support & custom `cacheHandler` |
| **Next.js / Workers (Serverless / Edge)** | `unstorage` | Best cross-runtime and Edge compatibility |
| **AdonisJS** | `@adonisjs/cache` (`bentocache`) | First-party wrapper reusing Lucid DB connections |
| **CLI / Electron Local Apps** | `keyv` (`@keyv/fs` / `@keyv/sqlite`) or `cacache` | Lightweight, reliable local persistence |
| **In-Memory Only (No Backend Switching)** | `lru-cache` | Best performance, bounded memory, mature API |
| **Private npm Registry Cache Proxy** | `Verdaccio` | Standard open-source npm package caching proxy |
