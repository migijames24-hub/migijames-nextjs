import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const R2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId:     process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.R2_BUCKET_NAME!;
const PUBLIC_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL!;

// ── Upload file directly ──────────────────────────────────────────────
export async function uploadToR2(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string
): Promise<string> {
  await R2.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key:    key,
      Body:   body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000",
    })
  );
  return `${PUBLIC_URL}/${key}`;
}

// ── Generate presigned URL (client-side direct upload) ────────────────
export async function getPresignedUploadUrl(
  key: string,
  contentType: string,
  expiresIn = 300
): Promise<string> {
  return getSignedUrl(
    R2,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
    { expiresIn }
  );
}

// ── Delete file ───────────────────────────────────────────────────────
export async function deleteFromR2(key: string): Promise<void> {
  await R2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
}

// ── Helper: build storage key ─────────────────────────────────────────
export function buildKey(folder: "products" | "clients" | "misc", filename: string) {
  const timestamp = Date.now();
  return `${folder}/${timestamp}-${filename}`;
}

export function getPublicUrl(key: string) {
  return `${PUBLIC_URL}/${key}`;
}
