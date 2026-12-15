// The same-origin server accepts {ad, telefon, email, konu, mesaj} and returns
// JSON {ok:true} once its SMTP transport accepts the request. No client storage.
export async function submitContact(fields, send = fetch) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await send('/api/contact', {
      method: 'POST', mode: 'same-origin', redirect: 'error', cache: 'no-store',
      headers: {'Content-Type':'application/json', Accept:'application/json'},
      signal: controller.signal,
      body: JSON.stringify(fields)
    });
    if (!response.ok || !/^application\/json\b/i.test(response.headers.get('content-type') || '')) return false;
    return (await response.json())?.ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}
