const SESSION_KEY = "vr_digital_admin_session";

function readResponseBody(response, body) {
  if (response.ok) {
    return body;
  }

  const message = body?.message || body?.error || `请求失败：${response.status} ${response.statusText}`;
  throw new Error(message);
}

export function getAdminSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || '{"token":"","user":null}');
  } catch {
    return { token: "", user: null };
  }
}

export function setAdminSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearAdminSession() {
  localStorage.removeItem(SESSION_KEY);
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
