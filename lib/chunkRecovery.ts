const CHUNK_ERR_RE =
  /ChunkLoadError|Loading chunk|CSS_CHUNK_LOAD_FAILED|Failed to fetch dynamically imported module/i;

/**
 * Automatically reloads once per 15 seconds if a Next.js chunk or CSS asset
 * fails to load after a deployment change.
 */
export function recoverOnChunkError(error: Error | undefined): void {
  if (!error || !CHUNK_ERR_RE.test(error.message || "")) return;
  try {
    const key = "gf_asset_recover";
    const now = Date.now();
    const last = Number(sessionStorage.getItem(key) || "0");
    if (now - last > 15000) {
      sessionStorage.setItem(key, String(now));
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
}
