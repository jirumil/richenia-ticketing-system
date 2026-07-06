const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("helpdesk_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.idempotencyKey ? { "Idempotency-Key": options.idempotencyKey } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    method: options.method,
    body: options.body,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = data?.message || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

export const apiRegister = (payload) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(payload) });

export const apiLogin = (payload) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(payload) });

export const apiGetMe = () => request("/auth/me");

export const apiGetTickets = (query = "") => request(`/tickets${query}`);

export const apiGetTicketById = (id) => request(`/tickets/${id}`);

export const apiCreateTicket = (payload, idempotencyKey) =>
  request("/tickets", { method: "POST", body: JSON.stringify(payload), idempotencyKey });

export const apiUpdateTicket = (id, payload, idempotencyKey) =>
  request(`/tickets/${id}`, { method: "PUT", body: JSON.stringify(payload), idempotencyKey });

export const apiGetArticles = (query = "") => request(`/articles${query}`);

export const apiGetArticleById = (id) => request(`/articles/${id}`);

export const apiCreateArticle = (payload, idempotencyKey) =>
  request("/articles", { method: "POST", body: JSON.stringify(payload), idempotencyKey });

export const apiUpdateArticle = (id, payload, idempotencyKey) =>
  request(`/articles/${id}`, { method: "PUT", body: JSON.stringify(payload), idempotencyKey });

export const apiDeleteArticle = (id) => request(`/articles/${id}`, { method: "DELETE" });