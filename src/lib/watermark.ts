import fs from "fs";
import path from "path";
import sharp from "sharp";

const WATERMARK_LOGO_PATH = path.join(
  process.cwd(),
  "public",
  "uploads",
  "anka",
  "anka-logo-dark.png"
);

const WATERMARK_FOLDERS = new Set(["products", "categories"]);
const WATERMARK_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
]);

let cachedLogoBuffer: Buffer | null = null;

function getLogoBuffer(): Buffer | null {
  if (cachedLogoBuffer) return cachedLogoBuffer;
  if (!fs.existsSync(WATERMARK_LOGO_PATH)) return null;
  cachedLogoBuffer = fs.readFileSync(WATERMARK_LOGO_PATH);
  return cachedLogoBuffer;
}

export async function maybeApplyWatermark({
  buffer,
  folder,
  mimeType,
  opacity = 0.24,
}: {
  buffer: Buffer;
  folder: string;
  mimeType: string;
  opacity?: number;
}): Promise<{ buffer: Buffer; mimeType: string; watermarked: boolean }> {
  const normalizedMime = mimeType.toLowerCase();
  if (
    !WATERMARK_FOLDERS.has(folder) ||
    !WATERMARK_MIME_TYPES.has(normalizedMime)
  ) {
    return { buffer, mimeType, watermarked: false };
  }

  const logoBuf = getLogoBuffer();
  if (!logoBuf) {
    return { buffer, mimeType, watermarked: false };
  }

  try {
    const base = sharp(buffer).rotate();
    const meta = await base.metadata();
    const imgW = meta.width || 0;
    const imgH = meta.height || 0;
    if (imgW < 40 || imgH < 40) {
      return { buffer, mimeType, watermarked: false };
    }

    const targetWmW = Math.max(40, Math.round(imgW * 0.52));
    const targetWmH = Math.max(20, Math.round(imgH * 0.55));

    const { data, info } = await sharp(logoBuf)
      .resize({
        width: targetWmW,
        height: targetWmH,
        fit: "inside",
        withoutEnlargement: false,
      })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    for (let i = 3; i < data.length; i += 4) {
      data[i] = Math.round(data[i] * opacity);
    }

    const translucentWm = await sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4,
      },
    })
      .png()
      .toBuffer();

    const composited = base.composite([
      {
        input: translucentWm,
        gravity: "center",
        blend: "over",
      },
    ]);

    let outBuffer: Buffer;
    let outMime = normalizedMime;

    if (normalizedMime === "image/png") {
      outBuffer = await composited.png({ compressionLevel: 9 }).toBuffer();
    } else if (normalizedMime === "image/webp") {
      outBuffer = await composited.webp({ quality: 90 }).toBuffer();
    } else {
      outBuffer = await composited.jpeg({ quality: 90 }).toBuffer();
      outMime = "image/jpeg";
    }

    return { buffer: outBuffer, mimeType: outMime, watermarked: true };
  } catch {
    return { buffer, mimeType, watermarked: false };
  }
}
