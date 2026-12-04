"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links: [href: string, label: string][] = [
  ["/", "Home"],
  ["/learn", "Learn"],
  ["/do", "Do"],
  ["/hear", "Hear"],
  ["/discuss", "Discuss"],
  ["/partner", "Partner"],
];

export function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      <div className="wrap">
        <Link className="logo" href="/">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <path d="M6 8a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H18l-9 8v-8a6 6 0 0 1-3-5z" fill="#fff" />
            <path d="M18 9h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#ff6b4a" />
          </svg>
          ScrubUp
        </Link>
        <div className="links">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
