import { Link } from "react-router";

import { ContactEmail } from "~/components/contact-email";
import { QUESTIONS } from "~/content/support";

export function meta() {
  return [
    { title: "Support | Her Bloom" },
    {
      name: "description",
      content:
        "Help with Her Bloom: forgotten PINs, new phones, reminders, sharing with a guardian and how to contact us.",
    },
  ];
}

export default function Support() {
  return (
    <div className="reading">
      <h1>Help with Her Bloom</h1>
      <p className="text-xl text-muted">
        Quick answers for young people and their guardians, and how to reach us if yours isn’t here.
      </p>
      <section className="rounded-2xl bg-primary p-6 text-on-primary">
        <h2>If you need help right now</h2>
        <p>
          If you’re in danger or feel very unwell, call your local emergency number or tell an adult you trust. We’re
          not a medical or emergency service, and nobody at Her Bloom sees what you log.
        </p>
      </section>
      {QUESTIONS.map(({ topic, items }) => (
        <section key={topic}>
          <h2>{topic}</h2>
          {items.map(({ q, a }) => (
            <div key={q} className="mt-3">
              <h3 className="text-lg font-bold">{q}</h3>
              <p className="mt-1">{a}</p>
            </div>
          ))}
        </section>
      ))}
      <section>
        <h2>Contact us</h2>
        <p className="text-xl font-bold">
          <ContactEmail />
        </p>
        <p>
          Tell us what happened, whether you use iPhone or Android, and the app version if you know it. Please don’t
          include private details about your body. We’ll see your email address, so ask an adult to write for you if
          you’d rather.
        </p>
        <p>“Send feedback” in Settings is for ideas and problems. We can’t reply to those messages.</p>
        <p>
          To remove your information, see{" "}
          <Link to="/delete-data" className="link">
            Delete your data
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
