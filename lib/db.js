import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureFile(fileName) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const filePath = path.join(DATA_DIR, fileName);
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf-8");
  }
  return filePath;
}

export async function readCollection(fileName) {
  const filePath = await ensureFile(fileName);
  const raw = await fs.readFile(filePath, "utf-8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function appendToCollection(fileName, record) {
  const filePath = await ensureFile(fileName);
  const items = await readCollection(fileName);
  items.unshift(record);
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf-8");
  return record;
}

/**
 * NOTE FOR PRODUCTION:
 * This uses the local filesystem (/data/*.json) which is perfect for local dev
 * and platforms with persistent disks. On serverless platforms like Vercel,
 * the filesystem is READ-ONLY at runtime (except /tmp, which is wiped on
 * every cold start) — so writes here won't persist in production.
 *
 * When you're ready to go live, swap these two functions to use a real
 * database (MongoDB Atlas, Supabase/Postgres, PlanetScale, etc). Every API
 * route in /app/api only talks to readCollection() / appendToCollection(),
 * so that's the only file you'd need to change.
 */
