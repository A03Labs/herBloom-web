import { LegalPage } from "~/components/legal-page";
import { TERMS } from "~/content/legal";

export function meta() {
  return [{ title: `${TERMS.title} | Her Bloom` }, { name: "description", content: TERMS.summary }];
}

export default function Terms() {
  return <LegalPage doc={TERMS} />;
}
