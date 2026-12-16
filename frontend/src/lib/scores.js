import { apiFetch, getToken, setToken } from "./api.js";
import { adalahTokenLokal } from "./authLokal.js";

const STORAGE_KEY = "songosains:skor";
const ACTIVE_USER_KEY = "songosains:skor-user";
const LEGACY_MIGRATED_KEY = "songosains:skor-migrated";
const ANONYMOUS_KEY = `${STORAGE_KEY}:anonymous`;
let requestToken = null;
let requestUser = null;
let requestInFlight = null;

function userStorageKey(userId = localStorage.getItem(ACTIVE_USER_KEY)) {
  return userId ? `${STORAGE_KEY}:user:${userId}` : ANONYMOUS_KEY;
}

function migrateLegacyScores() {
  try {
    if (localStorage.getItem(LEGACY_MIGRATED_KEY) === "1") return;
    const legacy = localStorage.getItem(STORAGE_KEY);
    if (legacy && !localStorage.getItem(ANONYMOUS_KEY)) {
      localStorage.setItem(ANONYMOUS_KEY, legacy);
    }
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(LEGACY_MIGRATED_KEY, "1");
  } catch {
    return;
  }
}

function readAll(userId) {
  migrateLegacyScores();
  try {
    const data = JSON.parse(localStorage.getItem(userStorageKey(userId)) ?? "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

function writeAll(scores, userId) {
  try {
    localStorage.setItem(userStorageKey(userId), JSON.stringify(scores));
  } catch {
    return false;
  }
  return true;
}

function mergeSkor(target, source) {
  for (const [kunci, item] of Object.entries(source)) {
    if (item?.skor == null || !Number.isFinite(Number(item.skor))) continue;
    const sebelumnya = Number(target[kunci]?.skor);
    target[kunci] = {
      ...target[kunci],
      skor: Math.max(Number.isFinite(sebelumnya) ? sebelumnya : 0, Number(item.skor)),
    };
  }
}

function laporkanKegagalanSinkronisasi(error) {
  if (typeof window !== "undefined") {
    if (error?.status === 401) {
      setToken(null);
      window.dispatchEvent(new CustomEvent("songosains:session-expired"));
    }
    window.dispatchEvent(
      new CustomEvent("songosains:sync-error", {
        detail: error instanceof Error ? error.message : String(error),
      })
    );
  }
}

export function bacaSkor(kunci) {
  return readAll()[kunci] ?? {};
}

export function setPemilikSkor(userId) {
  migrateLegacyScores();
  try {
    if (userId == null) localStorage.removeItem(ACTIVE_USER_KEY);
    else localStorage.setItem(ACTIVE_USER_KEY, String(userId));
  } catch {
    return false;
  }
  return true;
}

export function simpanSkor(kunci, skor) {
  const semua = readAll();
  const sebelumnya = Number(semua[kunci]?.skor);
  const skorTerbaik = Math.max(Number.isFinite(sebelumnya) ? sebelumnya : 0, skor);
  semua[kunci] = { ...semua[kunci], skor: skorTerbaik };

  writeAll(semua);
  const token = getToken();
  if (!token || adalahTokenLokal(token)) return;

  apiFetch("/api/progres", {
    method: "PUT",
    token,
    body: { materi_key: kunci, skor: skorTerbaik },
  }).catch(laporkanKegagalanSinkronisasi);
}

async function sinkronkanDenganToken(token, userId) {
  const response = await apiFetch("/api/progres", { token });
  if (!Array.isArray(response?.progres)) {
    throw new Error("Respons progres dari server tidak valid.");
  }

  const semua = readAll(userId);
  mergeSkor(semua, readAll(null));
  for (const item of response.progres) {
    if (typeof item?.materi_key !== "string") continue;
    mergeSkor(semua, { [item.materi_key]: { skor: item.skor } });
  }
  writeAll(semua, userId);

  const daftar = Object.entries(semua).filter(
    ([, item]) => item?.skor != null && Number.isFinite(Number(item.skor))
  );
  for (let i = 0; i < daftar.length; i += 10) {
    await Promise.all(
      daftar.slice(i, i + 10).map(([materiKey, item]) =>
        apiFetch("/api/progres", {
          method: "PUT",
          token,
          body: { materi_key: materiKey, skor: Number(item.skor) },
        })
      )
    );
  }
  writeAll({}, null);
}

export function sinkronkanSkor(userId) {
  const token = getToken();
  if (!token || userId == null || adalahTokenLokal(token)) return Promise.resolve();
  if (requestInFlight && requestToken === token && requestUser === String(userId)) {
    return requestInFlight;
  }

  requestToken = token;
  requestUser = String(userId);
  requestInFlight = sinkronkanDenganToken(token, String(userId)).finally(() => {
    if (requestToken === token && requestUser === String(userId)) {
      requestToken = null;
      requestUser = null;
      requestInFlight = null;
    }
  });
  return requestInFlight;
}
