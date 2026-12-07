import { createClient } from '@libsql/client';
import path from 'path';
import fs from 'fs';
import { STORE_PRODUCTS, BLOG_POSTS } from './seed-data';

function createRawClient() {
  const tursoUrl = (process.env.TURSO_DATABASE_URL || '').trim();
  const tursoToken = (process.env.TURSO_AUTH_TOKEN || '').trim();

  if (tursoUrl) {
    return createClient({
      url: tursoUrl,
      authToken: tursoToken || undefined,
    });
  }

  // Local fallback if TURSO_DATABASE_URL is not set
  const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'magnova.db');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  return createClient({
    url: `file:${dbPath}`,
  });
}

// Converts @named parameters (like @slug) into libSQL-compatible :named parameters
function normalizeNamedParams(sql, params) {
  if (
    params.length === 1 &&
    params[0] !== null &&
    typeof params[0] === 'object' &&
    !Array.isArray(params[0])
  ) {
    const obj = params[0];
    const mapped = {};
    for (const [k, v] of Object.entries(obj)) {
      mapped[k.replace(/^[@:$]/, '')] = v === undefined ? null : v;
    }
    return {
      sql: sql.replace(/@([a-zA-Z0-9_]+)/g, ':$1'),
      args: mapped,
    };
  }
  return {
    sql,
    args: params.map((v) => (v === undefined ? null : v)),
  };
}

function wrapClient(client) {
  return {
    raw: client,

    async exec(sql) {
      return client.executeMultiple(sql);
    },

    prepare(sql) {
      return {
        async get(...params) {
          const stmt = normalizeNamedParams(sql, params);
          const res = await client.execute(stmt);
          return res.rows[0] ? { ...res.rows[0] } : undefined;
        },
        async all(...params) {
          const stmt = normalizeNamedParams(sql, params);
          const res = await client.execute(stmt);
          return res.rows.map((r) => ({ ...r }));
        },
        async run(...params) {
          const stmt = normalizeNamedParams(sql, params);
          const res = await client.execute(stmt);
          return {
            changes: res.rowsAffected ?? 0,
            lastInsertRowid:
              res.lastInsertRowid !== undefined ? Number(res.lastInsertRowid) : undefined,
          };
        },
      };
    },
  };
}

async function init() {
  const raw = createRawClient();
  const db = wrapClient(raw);

  await raw.executeMultiple(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'product',
      product_category TEXT, application TEXT,
      name TEXT NOT NULL, company TEXT, email TEXT NOT NULL, phone TEXT,
      quantity TEXT, delivery_date TEXT, requirement TEXT NOT NULL,
      file_path TEXT, status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS store_products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      spec TEXT,
      price INTEGER NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      image TEXT,
      popularity INTEGER DEFAULT 0,
      inductance_mh REAL,
      current_a REAL,
      power_w REAL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      items TEXT NOT NULL,
      total INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      body TEXT NOT NULL,
      category TEXT NOT NULL,
      image TEXT,
      published_at TEXT NOT NULL,
      read_minutes INTEGER NOT NULL
    );
  `);

  // Remove any obsolete SMPS Transformer entries
  await raw.execute(
    `DELETE FROM store_products WHERE category = 'SMPS Transformers' OR name LIKE '%SMPS%'`
  );

  // Batch upsert all items from STORE_PRODUCTS into Turso
  if (Array.isArray(STORE_PRODUCTS) && STORE_PRODUCTS.length > 0) {
    await raw.batch(
      STORE_PRODUCTS.map((r) => ({
        sql: `
          INSERT INTO store_products (slug,name,category,spec,price,stock,image,popularity,inductance_mh,current_a,power_w)
          VALUES (:slug,:name,:category,:spec,:price,:stock,:image,:popularity,:inductance_mh,:current_a,:power_w)
          ON CONFLICT(slug) DO UPDATE SET
            name = excluded.name,
            category = excluded.category,
            spec = excluded.spec,
            price = excluded.price,
            image = excluded.image,
            popularity = excluded.popularity,
            inductance_mh = excluded.inductance_mh,
            current_a = excluded.current_a,
            power_w = excluded.power_w
        `,
        args: {
          slug: r.slug,
          name: r.name,
          category: r.category,
          spec: r.spec ?? null,
          price: r.price ?? 0,
          stock: r.stock ?? 0,
          image: r.image ?? null,
          popularity: r.popularity ?? 0,
          inductance_mh: r.inductance_mh ?? null,
          current_a: r.current_a ?? null,
          power_w: r.power_w ?? null,
        },
      })),
      'write'
    );
  }

  // Seed blog_posts if empty
  const countRes = await raw.execute('SELECT COUNT(*) AS c FROM blog_posts');
  const postCount = Number(countRes.rows?.[0]?.c || 0);

  if (postCount === 0 && Array.isArray(BLOG_POSTS) && BLOG_POSTS.length > 0) {
    await raw.batch(
      BLOG_POSTS.map((r) => ({
        sql: `
          INSERT INTO blog_posts (slug,title,excerpt,body,category,image,published_at,read_minutes)
          VALUES (:slug,:title,:excerpt,:body,:category,:image,:published_at,:read_minutes)
        `,
        args: {
          slug: r.slug,
          title: r.title,
          excerpt: r.excerpt,
          body: r.body,
          category: r.category,
          image: r.image ?? null,
          published_at: r.published_at,
          read_minutes: r.read_minutes,
        },
      })),
      'write'
    );
  }

  return db;
}

// Reuse initialized Turso client across serverless invocations / hot reloads
export async function getDb() {
  if (!globalThis.__magnovaDbPromise) {
    globalThis.__magnovaDbPromise = init().catch((err) => {
      globalThis.__magnovaDbPromise = null;
      throw err;
    });
  }
  return globalThis.__magnovaDbPromise;
}