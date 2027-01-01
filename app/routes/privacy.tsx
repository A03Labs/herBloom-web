import { LegalPage } from "~/components/legal-page";
import { PRIVACY } from "~/content/legal";

export function meta() {
  return [{ title: `${PRIVACY.title} | Her Bloom` }, { name: "description", content: PRIVACY.summary }];
}

export default function Privacy() {
  return <LegalPage doc={PRIVACY} />;
}
