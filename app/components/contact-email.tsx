import { LEGAL_EMAIL } from "~/content/legal";

/** The contact address as a link, or as plain text while it's still a placeholder. */
export function ContactEmail() {
  if (LEGAL_EMAIL.startsWith("[")) return <>{LEGAL_EMAIL}</>;
  return (
    <a href={`mailto:${LEGAL_EMAIL}`} className="link wrap-anywhere">
      {LEGAL_EMAIL}
    </a>
  );
}
