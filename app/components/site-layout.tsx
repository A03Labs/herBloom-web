import { Link, NavLink, Outlet, useLocation } from "react-router";

import { Flower } from "~/components/flower";
import { ContactEmail } from "~/components/contact-email";
import { LEGAL_OWNER, missingDetails } from "~/content/legal";

const LINKS = [
  { to: "/support", label: "Support" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/delete-data", label: "Delete data" },
];

function NavLinks({ className }: { className: string }) {
  return LINKS.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      className={`flex items-center decoration-2 underline-offset-6 hover:text-primary hover:underline aria-[current=page]:text-primary aria-[current=page]:underline ${className}`}
    >
      {label}
    </NavLink>
  ));
}

/** The links behind a button on phones. A <details>, so it opens even before the scripts load. */
function MobileMenu() {
  const { key } = useLocation();
  return (
    // A new key on every navigation closes the menu.
    <details
      key={key}
      className="group sm:hidden"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !e.currentTarget.open) return;
        e.currentTarget.open = false;
        e.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary className="-mr-2.5 flex size-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menu</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="w-7 fill-none stroke-current stroke-[2.5] [stroke-linecap:round]"
        >
          <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
          <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
        </svg>
      </summary>
      <nav
        aria-label="Pages"
        className="absolute inset-x-0 top-full z-10 border-y border-border bg-background px-5 py-2 shadow-lg"
      >
        <NavLinks className="min-h-12 text-lg" />
      </nav>
    </details>
  );
}

/** Header and footer around every page. */
export default function SiteLayout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-3">
        Skip to the page
      </a>
      {/* {missingDetails.length > 0 && (
        <p className="bg-sun py-3 text-[15px] font-bold text-ink">
          <span className="wrap block">
            Draft, not ready to publish. Still to fill in, in app/content/legal.ts: {missingDetails.join(", ")}
          </span>
        </p>
      )} */}
      <header className="relative">
        <div className="wrap flex items-center justify-between gap-8 py-3">
          <Link to="/" className="flex min-h-11 items-center gap-2.5 text-xl font-bold">
            <Flower className="w-8" />
            Her Bloom
          </Link>
          <nav aria-label="Pages" className="hidden gap-x-5 sm:flex">
            <NavLinks className="min-h-11" />
          </nav>
          <MobileMenu />
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="bg-surface text-[15px] text-muted">
        <div className="wrap grid gap-1.5 pt-8 pb-12">
          <p>
            Her Bloom is made by {LEGAL_OWNER}. Contact: <ContactEmail />
          </p>
          <p>Her Bloom gives general information. It isn’t a doctor, and it can’t replace one.</p>
        </div>
      </footer>
    </>
  );
}
