import fs from "fs";
import path from "path";
import { cache } from "react";
import { revalidatePath } from "next/cache";
import { initialSeedData } from "./seed";
import { slugify } from "./format";
import { SiteDatabase } from "./types";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  SUPABASE_STORE_ROW_ID,
  SUPABASE_STORE_TABLE,
} from "./supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const CACHE_TTL_MS = 30_000;

const globalForDb = globalThis as unknown as {
  __ankaDbCache?: { data: SiteDatabase; expiresAt: number } | null;
  __ankaDbInFlight?: Promise<SiteDatabase> | null;
};

function normalizeDb(parsed: SiteDatabase): { db: SiteDatabase; changed: boolean } {
  let changed = false;
  if (!Array.isArray(parsed.authors) || parsed.authors.length === 0) {
    parsed.authors = structuredClone(initialSeedData.authors);
    parsed.events = (parsed.events || []).map((e) => ({
      ...e,
      authorId: e.authorId || "auth-1",
      status: e.status || (e.active ? "Published" : "Draft"),
    }));
    changed = true;
  } else {
    parsed.authors = parsed.authors.map((a) => {
      const nameSlug = a.name?.trim() ? slugify(a.name) : "";
      if (
        nameSlug &&
        (!a.slug?.trim() ||
          (a.slug === "tim-teknis-anka" && nameSlug !== "tim-teknis-anka"))
      ) {
        changed = true;
        return { ...a, slug: nameSlug };
      }
      return a;
    });
  }
  return { db: parsed, changed };
}

function readLocalSeedOrFile(): SiteDatabase {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const parsed = JSON.parse(raw) as SiteDatabase;
      return normalizeDb(parsed).db;
    }
  } catch {
    // Fallback ke initialSeedData jika file lokal tidak terbaca
  }
  return structuredClone(initialSeedData);
}

function ensureLocalDbFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialSeedData, null, 2), "utf-8");
  }
}

async function fetchDbDirect(): Promise<SiteDatabase> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from(SUPABASE_STORE_TABLE)
      .select("data")
      .eq("id", SUPABASE_STORE_ROW_ID)
      .maybeSingle();

    if (error) {
      throw new Error(`Gagal membaca database Supabase: ${error.message}`);
    }

    if (!data?.data) {
      const seeded = readLocalSeedOrFile();
      await writeDb(seeded);
      return seeded;
    }

    const { db, changed } = normalizeDb(data.data as SiteDatabase);
    if (changed) {
      await writeDb(db);
    }
    return db;
  }

  ensureLocalDbFile();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw) as SiteDatabase;
    const { db, changed } = normalizeDb(parsed);
    if (changed) {
      await writeDb(db);
    }
    return db;
  } catch {
    const fallback = structuredClone(initialSeedData);
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), "utf-8");
    return fallback;
  }
}

const readDbPerRequest = cache(async (): Promise<SiteDatabase> => {
  const now = Date.now();
  const cached = globalForDb.__ankaDbCache;
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  if (!globalForDb.__ankaDbInFlight) {
    globalForDb.__ankaDbInFlight = fetchDbDirect()
      .then((db) => {
        globalForDb.__ankaDbCache = {
          data: db,
          expiresAt: Date.now() + CACHE_TTL_MS,
        };
        return db;
      })
      .finally(() => {
        globalForDb.__ankaDbInFlight = null;
      });
  }

  return globalForDb.__ankaDbInFlight;
});

export async function readDb(): Promise<SiteDatabase> {
  return readDbPerRequest();
}

export async function writeDb(data: SiteDatabase): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from(SUPABASE_STORE_TABLE).upsert(
      {
        id: SUPABASE_STORE_ROW_ID,
        data,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (error) {
      throw new Error(`Gagal menyimpan database Supabase: ${error.message}`);
    }
    globalForDb.__ankaDbCache = {
      data,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };
    try {
      revalidatePath("/", "layout");
    } catch {
      // Abaikan jika dipanggil di luar context request Next.js
    }
    return;
  }

  ensureLocalDbFile();
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpFile, DB_FILE);
  globalForDb.__ankaDbCache = {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };
  try {
    revalidatePath("/", "layout");
  } catch {
    // Abaikan jika dipanggil di luar context request Next.js
  }
}

export async function updateDb(
  updater: (db: SiteDatabase) => SiteDatabase | void
): Promise<SiteDatabase> {
  // Selalu baca kondisi terbaru dari sumber saat melakukan mutasi
  const db = await fetchDbDirect();
  const maybeNext = updater(db);
  const next = maybeNext ?? db;
  await writeDb(next);
  return next;
}
