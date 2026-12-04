@AGENTS.md

# ScrubUp website

ScrubUp is a student-led nonprofit: a free, low-pressure community for middle and high school students who think they might want to go into medicine. This is its website.

## Stack

- Next.js (App Router, TypeScript), plain global CSS in `src/app/globals.css`. No Tailwind.
- Fonts: Fredoka (headings) and Nunito Sans (body) via `next/font`, exposed as `--font-fredoka` and `--font-nunito`.
- Run locally: `npm run dev -- -p 3100` (port 3000 belongs to another project on this machine).

## Where things are

- Pages: `src/app/<page>/page.tsx` (Home, About, Learn, Do, Hear, Discuss, Partner).
- Text that lists or repeats (resources, curriculum units, board, founder road, TV shows, forum topics, contact email): `src/data/content.ts`. Change content there, not in the pages.
- Interactive parts (client components): `src/components/` — `Board`, `FounderRoad`, `Curriculum`, `Stories`, `Modal`, `Nav`.
- U.S. partner map: `src/components/usMapSvg.ts` (SVG string from the prototype).
- `prototype/scrubup-prototype.html`: the original one-page design from Claude. The site's look follows it; keep it for reference.

## Design rules

- Keep the prototype's look: scrub blue, sunny yellow, coral accent; rounded cards; one blue title band per page.
- Voice: casual, warm, student to student, but trustworthy for parents.
- Light and dark mode both follow the system setting (`light-dark()` colours in `:root`).

## Not built yet

- Accounts, the Discuss forum, emailed forms, and the private admin notes/tasks page. All "Join", "Request", "Share" and "Apply" buttons currently jump to the footer email.
- Placeholders to replace before launch: the board members, the sample partner states on the map, and `hello@scrubup.org`.

## Audience safety

Members include middle schoolers. Anything that collects personal information (accounts, forms, posts) must respect COPPA: no accounts for under-13s without verified parental consent.
