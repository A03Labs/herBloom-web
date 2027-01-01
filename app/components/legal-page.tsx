import { Fragment } from "react";

import { ContactEmail } from "~/components/contact-email";
import { LEGAL_EMAIL, LEGAL_UPDATED, type LegalDocument } from "~/content/legal";

/** Text from legal.ts, with the contact address made into a link. */
function Prose({ text }: { text: string }) {
  return text.split(LEGAL_EMAIL).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <ContactEmail />}
      {part}
    </Fragment>
  ));
}

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <div className="reading">
      <p className="text-[15px] text-muted">Last updated {LEGAL_UPDATED}</p>
      <h1>{doc.title}</h1>
      <p className="text-xl text-muted">{doc.summary}</p>
      {doc.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p}>
              <Prose text={p} />
            </p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>
                  <Prose text={b} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
