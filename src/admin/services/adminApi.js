const SESSION_KEY = "vr_digital_admin_session";
export const ADMIN_SESSION_EVENT = "vr-digital-admin-session-updated";

function createEmptySession() {
  return { token: "", user: null };
}

function notifySessionChange() {
  window.dispatchEvent(new Event(ADMIN_SESSION_EVENT));
}

function readResponseBody(response, body) {
  if (response.status === 401) {
    clearAdminSession();
  }

  if (response.ok) {
    return body;
  }

  const message = body?.message || body?.error || `请求失败：${response.status} ${response.statusText}`;
  throw new Error(message);
}

export function getAdminSession() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SESSION_KEY) || '{"token":"","user":null}');
    return {
      token: parsed?.token || "",
      user: parsed?.user || null
    };
  } catch {
    return createEmptySession();
  }
}

export function setAdminSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  notifySessionChange();
}

export function clearAdminSession() {
  localStorage.removeItem(SESSION_KEY);
  notifySessionChange();
}

export async function apiRequest(path, options = {}) {
  const session = getAdminSession();
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (session.token) {
    headers.set("Authorization", `Bearer ${session.token}`);
  }

  const response = await fetch(path, {
    ...options,
    headers
  });

  const body = await response.json().catch(() => ({}));
  return readResponseBody(response, body);
}

export async function login(username, password) {
  const response = await apiRequest("/api/admin/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password })
  });

  setAdminSession(response);
  return response;
}

export async function fetchAdminProfile() {
  const user = await apiRequest("/api/admin/auth/me");
  const current = getAdminSession();
  const nextSession = {
    ...current,
    user
  };

  setAdminSession(nextSession);
  return nextSession;
}

export async function uploadMedia(file, title = "") {
  const session = getAdminSession();
  const formData = new FormData();
  formData.append("file", file);
  formData.append("title", title || file.name);

  const response = await fetch("/api/admin/media/upload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${session.token}`
    },
    body: formData
  });

  const body = await response.json().catch(() => ({}));
  return readResponseBody(response, body);
}
