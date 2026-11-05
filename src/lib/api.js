const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function postContact(data) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    // Non-JSON response (e.g. an HTML error page)
  }

  if (!res.ok) {
    throw new Error(body?.error || "Request failed");
  }

  return body;
}
