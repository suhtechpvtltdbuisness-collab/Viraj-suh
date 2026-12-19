// Image files live on ImageKit; MongoDB keeps only their address.
import { mediaCollection } from "./media";

const UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";
export const IMAGE_FOLDER = "/VirajImages";

export class ImageKitError extends Error {}

/** Uploads to the VirajImages folder, records the URL in MongoDB and returns it. */
export async function saveImage(data: Buffer, contentType: string, name: string) {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) throw new ImageKitError("IMAGEKIT_PRIVATE_KEY is not set in backend/.env");
  const media = await mediaCollection();

  const form = new FormData();
  form.set("file", new Blob([new Uint8Array(data)], { type: contentType }), name);
  form.set("fileName", name);
  form.set("folder", IMAGE_FOLDER);
  form.set("useUniqueFileName", "true");

  const res = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}` },
    body: form,
    signal: AbortSignal.timeout(30_000),
  });
  const body = (await res.json().catch(() => null)) as { url?: string; fileId?: string; filePath?: string; message?: string } | null;
  if (!res.ok || !body?.url) throw new ImageKitError(`ImageKit upload failed: ${body?.message ?? res.status}`);

  await media.insertOne({
    url: body.url,
    fileId: body.fileId,
    filePath: body.filePath,
    name,
    contentType,
    size: data.length,
    createdAt: new Date(),
  });
  return body.url;
}
