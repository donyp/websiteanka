import fs from "fs";
import path from "path";
import { initialSeedData } from "./seed";
import { SiteDatabase } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function ensureDbFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialSeedData, null, 2), "utf-8");
  }
}

export function readDb(): SiteDatabase {
  ensureDbFile();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw) as SiteDatabase;
  } catch {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialSeedData, null, 2), "utf-8");
    return structuredClone(initialSeedData);
  }
}

export function writeDb(data: SiteDatabase): void {
  ensureDbFile();
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpFile, DB_FILE);
}

export function updateDb(updater: (db: SiteDatabase) => SiteDatabase | void): SiteDatabase {
  const db = readDb();
  const maybeNext = updater(db);
  const next = maybeNext ?? db;
  writeDb(next);
  return next;
}
