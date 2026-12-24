import { loadPages } from '../../scripts/lib.mjs';

export const dynamic = 'force-static';

/** Everything the search box can find: name, address, section, other names and summary. It's fetched when search opens. */
export const GET = () => Response.json(loadPages().flatMap(({ slug, title, entries }) => entries.map(entry => [entry.title, `/${slug}#${entry.id}`, title, entry.also ?? '', entry.summary ?? ''])));
