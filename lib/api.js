// Browser se sirf /api/pn proxy par call hota hai. Token browser me kabhi nahi aata
// (HttpOnly cookie route handler set/read karta hai).

export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch('/api/pn/' + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
  });
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) {
    const err = new Error((data && data.error) || 'Kuch galat hua');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const fmt = (n) => '₹' + (Number(n) || 0).toFixed(2);
