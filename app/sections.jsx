'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { paint } from './frame';

/** Every section, in a menu that hangs from the bar. It closes when a link is followed, which a popover won't do by itself. */
export default function Sections({ groups }) {
  const here = usePathname();
  return (
    <div popover="auto" id="sections" className="sections" onClick={event => { if (event.target.closest('a')) event.currentTarget.hidePopover(); }}>
      {groups.map(([group, pages]) => (
        <section key={group}>
          <h2>{group}</h2>
          {pages.map(({ slug, title, ink }) => <Link key={slug} href={`/${slug}`} prefetch={false} aria-current={here === `/${slug}` ? 'page' : undefined} style={paint(ink)}>{title}</Link>)}
        </section>
      ))}
    </div>
  );
}
