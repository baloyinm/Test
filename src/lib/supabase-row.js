// Builds the row for the insert-only Supabase table (public.<prefix>_intake) and the REST request.
// Pure: no network, no secrets. Uses the PUBLISHABLE (anon) key only; the table's RLS allows insert, never read.
export function buildRow(d, { demo = true } = {}) {
  const row = { name: d.name, email: d.email, consent: d.consent === true, status: 'New', is_demo: demo };
  for (const k of ['phone', 'city', 'stage', 'budget', 'interest', 'source', 'message']) if (d[k]) row[k] = d[k];
  return row;
}
export function buildRequest(url, anonKey, table, row) {
  return {
    url: `${url.replace(/\/$/, '')}/rest/v1/${table}`,
    init: {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    },
  };
}
