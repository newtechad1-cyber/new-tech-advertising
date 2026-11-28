// Optional browser persistence must never overturn a confirmed server result.
// Keep a per-document fallback so blocked/quota-limited storage still lets the
// current conversation advance. This fallback does not survive a page reload.
const memory = new Map();
const memoryKey = (storageName, key) => storageName + ':' + key;

export function readBrowserStorage(storageName, key) {
  const identity = memoryKey(storageName, key);
  if (memory.has(identity)) return memory.get(identity);
  try { return globalThis[storageName]?.getItem(key) ?? null; }
  catch { return null; }
}

export function writeBrowserStorage(storageName, key, value) {
  const text = String(value);
  memory.set(memoryKey(storageName, key), text);
  try {
    const storage = globalThis[storageName];
    if (!storage) return false;
    storage.setItem(key, text);
    return true;
  } catch { return false; }
}

export function removeBrowserStorage(storageName, key) {
  // A tombstone prevents a failed removal from reviving stale credentials.
  memory.set(memoryKey(storageName, key), null);
  try {
    const storage = globalThis[storageName];
    if (!storage) return false;
    storage.removeItem(key);
    return true;
  } catch { return false; }
}
