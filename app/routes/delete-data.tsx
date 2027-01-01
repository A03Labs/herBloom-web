import { Link } from "react-router";

import { ContactEmail } from "~/components/contact-email";
import { KEPT } from "~/content/support";

export function meta() {
  return [
    { title: "Delete your data | Her Bloom" },
    {
      name: "description",
      content: "How to delete your Her Bloom data in the app, what is deleted, what is kept and for how long.",
    },
  ];
}

export default function DeleteData() {
  return (
    <div className="reading">
      <h1>Delete your Her Bloom data</h1>
      <p className="text-xl text-muted">
        You can delete everything yourself in the app. You don’t need to ask us, and there’s no account to close.
      </p>
      <section>
        <h2>If you log your period in Her Bloom</h2>
        <ol>
          <li>
            Open Her Bloom and go to <b>Settings</b>.
          </li>
          <li>
            Under “Your data”, tap <b>Delete all data</b>.
          </li>
          <li>
            Tap <b>Delete</b> to confirm.
          </li>
          <li>Stay online for a moment, then remove the app if you want to.</li>
        </ol>
        <p>
          This deletes your log from your phone and your sharing records from our server. It can’t be undone. If you’re
          offline, the server part finishes the next time you open Her Bloom with internet, so don’t remove the app
          before then.
        </p>
        <p>
          People you shared with stop getting updates. What they had from you is deleted from their phone the next time
          Her Bloom opens there with internet.
        </p>
      </section>
      <section>
        <h2>If you’re a guardian</h2>
        <ol>
          <li>
            Open Her Bloom to the <b>Family</b> screen.
          </li>
          <li>
            Tap <b>Stop using Her Bloom as a guardian</b> and confirm.
          </li>
        </ol>
        <p>
          This deletes the updates on your phone and your sharing records on our server. It doesn’t delete the young
          person’s own log, which is only on their phone.
        </p>
      </section>
      <section>
        <h2>To delete only some of it</h2>
        <ul>
          <li>To change or clear a day, open it from the calendar.</li>
          <li>
            To stop sharing with one person, go to Settings, then “Share with a grown-up”, and tap Remove next to their
            name.
          </li>
          <li>To stop getting updates about one child, open their page and tap “Stop getting updates”.</li>
        </ul>
      </section>
      <section>
        <h2>If you’ve already removed the app</h2>
        <p>
          Your log went with the app. If you never shared with a guardian, there are no sharing records on our server.
        </p>
        <p>
          If you did share, a random ID and your links may still be there. Ask each person you were linked with to
          remove you in their app, which deletes the link and any update still waiting. What’s left is a random ID that
          isn’t linked to anyone and, if you were a guardian with notifications on, the address for sending them to that
          phone.
        </p>
        <p>
          You can also write to us at <ContactEmail /> with the subject “Delete my data”. We’ll do what we can, but we
          don’t have your name, email or phone number on our server, so we often can’t tell which random ID is yours.
        </p>
        <p>
          If you sent feedback and want it removed, write to us with the words you used and roughly when you sent it, so
          we can find it.
        </p>
      </section>
      <section>
        <h2>What we delete, and when</h2>
        <dl className="border-t border-border">
          {KEPT.map(([what, when]) => (
            <div key={what} className="grid gap-x-7 gap-y-1 border-b border-border py-4 sm:grid-cols-[1fr_1.4fr]">
              <dt className="font-bold">{what}</dt>
              <dd>{when}</dd>
            </div>
          ))}
        </dl>
        <p>
          The{" "}
          <Link to="/privacy" className="link">
            privacy policy
          </Link>{" "}
          explains what each of these is for.
        </p>
      </section>
    </div>
  );
}
