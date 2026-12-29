const { createHash, randomUUID } = require("crypto");
const fs = require("fs/promises");

const cloudinaryConfig = () => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.");
  }
  return { cloudName, apiKey, apiSecret };
};

const sign = (params, apiSecret) => {
  const canonical = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  return createHash("sha1").update(`${canonical}${apiSecret}`).digest("hex");
};

const uploadToCloudinary = async (file, resourceType = "image") => {
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const publicId = randomUUID();
  const signedParams = { folder: "properties", public_id: publicId, timestamp };
  const form = new FormData();
  const fileBuffer = file.tempFilePath ? await fs.readFile(file.tempFilePath) : file.data;
  form.append("file", new Blob([fileBuffer], { type: file.mimetype || "application/octet-stream" }), file.name || "upload");
  form.append("api_key", apiKey);
  form.append("timestamp", String(timestamp));
  form.append("folder", "properties");
  form.append("public_id", publicId);
  form.append("signature", sign(signedParams, apiSecret));

  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`, {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(120000),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.secure_url || !result.public_id) {
    throw new Error(result?.error?.message || `Cloudinary upload failed (${response.status}).`);
  }
  return { url: result.secure_url, publicId: result.public_id, resourceType };
};

const deleteFromCloudinary = async (publicId, resourceType = "image") => {
  if (!publicId) return;
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const signedParams = { invalidate: "true", public_id: publicId, timestamp };
  const form = new FormData();
  form.append("public_id", publicId);
  form.append("api_key", apiKey);
  form.append("timestamp", String(timestamp));
  form.append("invalidate", "true");
  form.append("signature", sign(signedParams, apiSecret));

  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/destroy`, {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(30000),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !["ok", "not found"].includes(result.result)) {
    throw new Error(result?.error?.message || `Cloudinary delete failed (${response.status}).`);
  }
};

module.exports = { uploadToCloudinary, deleteFromCloudinary };
