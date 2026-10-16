/**
 * Media library storage (prototype).
 * Uploaded images are kept in localStorage as data URLs; bundled assets are
 * always available from public/images. Replace with a real asset API later.
 */

const KEY = "em-media-uploads-v1";
const MAX_UPLOAD_BYTES = 400 * 1024; // keep localStorage happy

export function listUploads() {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addUpload(dataUrl, label) {
  const uploads = listUploads();
  const entry = { id: `up-${Date.now().toString(36)}`, url: dataUrl, label: label || "Uploaded image" };
  uploads.unshift(entry);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(uploads));
    return { ok: true, entry };
  } catch {
    return {
      ok: false,
      error:
        "Browser storage is full — try a smaller image or reference one by URL instead.",
    };
  }
}

export function removeUpload(id) {
  const uploads = listUploads().filter((entry) => entry.id !== id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(uploads));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/** Reads a File into a data URL, enforcing the size limit. */
export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error("Image is larger than 400 KB — choose a smaller file or paste a URL."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}
