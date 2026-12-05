const STORAGE_KEY = "kk-kiosk-session";

type StoredTokens = {
  accessToken: string;
  refreshToken: string;
};

let accessToken: string | null = null;
let refreshToken: string | null = null;

function canUseStorage() {
  return typeof window !== "undefined";
}

export function hydrateTokensFromStorage() {
  if (!canUseStorage()) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as StoredTokens & { kiosk?: unknown };
    accessToken = parsed.accessToken ?? null;
    refreshToken = parsed.refreshToken ?? null;
  } catch {
    accessToken = null;
    refreshToken = null;
  }
}

export function setTokens(nextAccess: string | null, nextRefresh: string | null) {
  accessToken = nextAccess;
  refreshToken = nextRefresh;
}

export function persistSession(payload: unknown) {
  if (!canUseStorage()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function clearPersistedSession() {
  if (!canUseStorage()) return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getAccessToken() {
  return accessToken;
}

export function getRefreshToken() {
  return refreshToken;
}

export function readStoredSession<T>() {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
