// The two numbers in the top left corner: every page view so far, and how many people have the site on screen.
// All it learns about anybody is a random id their page makes up, deleted when they leave or go quiet.
// Anyone can send made-up views, as with any public counter. Add a rate limit if somebody does.
const quiet = 90_000; // a page checks in every minute

export async function onRequestPost({ request, env: { DB } }) {
  const { id, view, gone } = await request.json().catch(() => null) ?? {};
  if (typeof id !== 'string' || !/^\w{1,20}$/.test(id)) return new Response(null, { status: 400 });
  const sql = (text, ...values) => DB.prepare(text).bind(...values), now = Date.now();

  if (gone) {
    await sql('DELETE FROM here WHERE id = ?', id).run();
    return new Response(null, { status: 204 });
  }
  const count = () => DB.batch([
    ...view ? [sql('UPDATE total SET views = views + 1'), sql('DELETE FROM here WHERE seen < ?', now - quiet)] : [],
    sql('INSERT INTO here VALUES (?, ?) ON CONFLICT DO UPDATE SET seen = excluded.seen', id, now),
    sql('SELECT views, (SELECT count(*) FROM here WHERE seen >= ?) AS here FROM total', now - quiet),
  ]);
  const makeTables = () => DB.batch([
    sql('CREATE TABLE IF NOT EXISTS total (id INTEGER PRIMARY KEY, views INTEGER NOT NULL)'),
    sql('CREATE TABLE IF NOT EXISTS here (id TEXT PRIMARY KEY, seen INTEGER NOT NULL) WITHOUT ROWID'),
    sql('INSERT OR IGNORE INTO total VALUES (1, 0)'),
  ]);
  const replies = await count().catch(() => makeTables().then(count)); // only the very first visit finds no tables
  return Response.json(replies.at(-1).results[0]);
}
