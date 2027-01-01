// npm test   runs the view counter against a database in memory
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mock, test } from 'node:test';
import { onRequestPost } from '../functions/api/views.js';

// As much of Cloudflare's D1 as the counter uses. A batch is all or nothing there too.
const database = (db = new DatabaseSync(':memory:')) => {
  const bind = (text, values = []) => ({ bind: (...values) => bind(text, values), run: async () => ({ results: db.prepare(text).all(...values) }) });
  return {
    prepare: text => bind(text),
    async batch(all) {
      db.exec('BEGIN');
      try { const replies = []; for (const one of all) replies.push(await one.run()); db.exec('COMMIT'); return replies; } catch (error) { db.exec('ROLLBACK'); throw error; }
    },
  };
};

test('counts every view, and who is here now', async () => {
  mock.timers.enable({ apis: ['Date'], now: Date.UTC(2027, 0, 1) });
  const DB = database(), send = body => onRequestPost({ env: { DB }, request: new Request('http://localhost/api/views', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }) });
  const says = async (body, views, here) => assert.deepEqual({ ...await (await send(body)).json() }, { views, here });

  await says({ id: 'ann', view: true }, 1, 1); // makes its own tables
  await says({ id: 'ann', view: true }, 2, 1); // another page, same person
  await says({ id: 'ben', view: true }, 3, 2);
  await says({ id: 'ann' }, 3, 2); // only checking in
  assert.equal((await send({ id: 'ben', gone: true })).status, 204);
  await says({ id: 'ann' }, 3, 1);

  await says({ id: 'cat', view: true }, 4, 2);
  mock.timers.tick(91_000); // cat's phone died
  await says({ id: 'ann' }, 4, 1);

  for (const bad of ['', 'null', '{}', { id: 7 }, { id: '' }, { id: "x'; DROP TABLE total" }, { id: 'x'.repeat(21) }]) assert.equal((await send(bad)).status, 400);
  await says({ id: 'ann' }, 4, 1);
});
