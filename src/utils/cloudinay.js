// src/utils/cloudinary.js
export async function uploadImageToCloudinary(file, folder = "myweblo/projects") {
  if (!file) throw new Error("No file selected");
  if (!file.type?.startsWith("image/")) throw new Error("File must be an image");

  const cloudName = "dkgtjzxpb";
  const uploadPreset = "myweblo"; // must be an UNSIGNED upload preset name

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", uploadPreset);
  form.append("folder", folder);

  const res = await fetch(endpoint, { method: "POST", body: form });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // Cloudinary usually returns: { error: { message: "..." } }
    const msg =
      data?.error?.message ||
      `Cloudinary upload failed (HTTP ${res.status})`;
    throw new Error(msg);
  }

  return {
    imageUrl: data.secure_url,
    publicId: data.public_id,
    width: data.width,
    height: data.height,
    bytes: data.bytes,
    format: data.format,
  };
}