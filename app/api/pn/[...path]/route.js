import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Server-only: PN_API_URL (Render Paynix server). Browser ise nahi dekhta.
const API = process.env.PN_API_URL || 'https://paynix-wsf6.onrender.com';
const COOKIE = 'pn_token';
const AUTH_PATHS = ['login', 'signup'];

async function proxy(req, { params }) {
  const { path = [] } = await params;
  const p = path.join('/');
  const ck = cookies().get(COOKIE)?.value;

  const headers = { 'Content-Type': 'application/json' };
  if (ck) headers.Authorization = 'Bearer ' + ck;

  const isBody = !['GET', 'HEAD'].includes(req.method);
  const url = API + '/pn/' + p + (req.nextUrl.search || '');
  let upstream;
  try {
    upstream = await fetch(url, {
      method: req.method,
      headers,
      body: isBody ? await req.text() : undefined,
      cache: 'no-store',
    });
  } catch (e) {
    console.error('PROXY FETCH ERROR', url, e && e.message, e && e.cause && e.cause.message);
    return NextResponse.json(
      { error: 'Server se connect nahi ho paya', detail: String((e && e.message) || e) },
      { status: 502 }
    );
  }

  const text = await upstream.text();
  let data = null;
  try { data = JSON.parse(text); } catch (e) {}

  if (AUTH_PATHS.includes(p) && upstream.ok && data && data.token) {
    const { token, ...rest } = data;
    const out = NextResponse.json(rest, { status: upstream.status });
    out.cookies.set(COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 3600,
    });
    return out;
  }

  return new NextResponse(text, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export { proxy as GET, proxy as POST, proxy as DELETE };
