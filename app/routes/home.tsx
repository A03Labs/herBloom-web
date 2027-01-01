import { Link } from "react-router";

import { CycleFlower, Flower } from "~/components/flower";
import { StoreLinks } from "~/components/store-links";

const DESCRIPTION =
  "A friendly, private period tracker for your first period and the ones after. No account, no ads, and your log stays on your phone.";

export function meta() {
  return [
    { title: "Her Bloom: a private period tracker for first periods" },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: "Her Bloom" },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
  ];
}

const PETALS = [
  { swatch: "h-12 bg-primary", name: "Long petals are your period", detail: "Log a day in a few taps: bleeding, pain, mood and a private note." },
  { swatch: "h-12 bg-sun ring-2 ring-text", name: "The yellow petal is today", detail: "It moves around the flower as your cycle goes on." },
  { swatch: "h-10 bg-accent", name: "Green petals are a guess", detail: "They show when your next period is most likely. Guesses get closer as you log, and early cycles are often irregular." },
];

// Each topic has the same flower and colours as in the app, in light and dark.
const TOPICS = [
  { name: "Periods", detail: "Your first one, what’s normal, cramps, and pads, tampons and cups.", field: "#FFD0DD", flower: "#B3164F", petals: 5, width: 1 },
  { name: "Growing up", detail: "Puberty, breasts and bras, body hair and discharge.", field: "#FFE08A", flower: "#F08A24", petals: 11, width: 0.8 },
  { name: "Staying safe", detail: "Boundaries, safe and unsafe touch, and friends who push you.", field: "#C5DCFF", flower: "#1F55C4", petals: 4, width: 1.05 },
];

const TOOLS = [
  { name: "Help me say it", detail: "Words for talking to an adult, teacher or friend" },
  { name: "Feel better", detail: "Breathing, stretches and cramp helpers" },
  { name: "My bag", detail: "A checklist for your period kit" },
  { name: "My patterns", detail: "What you often log around your period" },
  { name: "Private reminders", detail: "A heads-up that never has to mention periods" },
];

const PRIVATE = [
  { name: "No account", detail: "We don’t ask for your email, phone number, location or contacts." },
  { name: "No ads or tracking", detail: "We don’t sell your information or watch what you do in the app." },
  { name: "App lock", detail: "Add a PIN, and unlock with your face or fingerprint if your phone can." },
  { name: "One button to delete", detail: "“Delete all data” clears your log whenever you want." },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-primary-soft">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="grid gap-6">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl">Your first period, and the ones after</h1>
            <p className="max-w-[46ch] text-xl">
              Her Bloom helps you keep track, guess when the next one might come, and find out what’s normal. What you
              log stays on your phone unless you choose to share it.
            </p>
            <StoreLinks />
          </div>
          <CycleFlower className="mx-auto w-full max-w-[520px]" />
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div>
          <h2 className="font-display text-4xl">One petal for every day</h2>
          <p className="mt-4 max-w-[42ch] text-muted">
            The Today screen draws your cycle as a flower, so you can see where you are at a glance.
          </p>
        </div>
        <ul className="grid gap-7">
          {PETALS.map(({ swatch, name, detail }) => (
            <li key={name} className="flex gap-5">
              <span aria-hidden="true" className={`w-4 shrink-0 self-start rounded-full ${swatch}`} />
              <div>
                <h3 className="text-xl font-bold">{name}</h3>
                <p className="mt-1 text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="font-display text-4xl">Answers for your age</h2>
        <p className="mt-4 max-w-[60ch] text-muted">
          Short articles in plain words, matched to how old you are. People aged 20 and over get their own health
          library and a cycle report to take to a doctor.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {TOPICS.map(({ name, detail, field, flower, petals, width }) => (
            <li
              key={name}
              style={{ background: field }}
              className="relative flex min-h-64 flex-col justify-end overflow-hidden rounded-[28px] p-6 text-ink"
            >
              <Flower
                petals={petals}
                width={width}
                color={flower}
                className="absolute -top-10 -right-10 w-44"
              />
              <h3 className="font-display text-3xl">{name}</h3>
              <p className="mt-2">{detail}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-12 border-t border-border">
          {TOOLS.map(({ name, detail }) => (
            <div key={name} className="grid gap-x-8 border-b border-border py-4 sm:grid-cols-[1fr_2fr]">
              <dt className="font-bold">{name}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-[#372343] text-[#FBF1FF]">
        <div className="wrap py-16 md:py-24">
          <h2 className="max-w-[20ch] text-4xl font-bold tracking-tight sm:text-5xl">Your log is yours</h2>
          <p className="mt-4 max-w-[60ch] text-lg">
            It’s kept on your phone and we can’t see it. That also means we can’t get it back if you lose the phone.
          </p>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {PRIVATE.map(({ name, detail }) => (
              <div key={name}>
                <dt className="text-xl font-bold text-[#FF9DB9]">{name}</dt>
                <dd className="mt-1">{detail}</dd>
              </div>
            ))}
          </dl>
          <Link to="/privacy" className="mt-10 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
            Read the privacy policy
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <h2 className="text-4xl font-bold tracking-tight">For parents and guardians</h2>
        <div className="grid gap-4">
          <p>
            A young person can invite you to see updates. They choose what to share, such as period dates or signs they
            might need help, and can change it or stop at any time. Their notes are never shared.
          </p>
          <p>
            Updates are locked on their phone and only yours has the key, so we can’t read them. Updates can be late or
            not arrive, so keep talking to each other too.
          </p>
          <p>
            <Link to="/support" className="link">
              Questions about sharing
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-primary-soft">
        <div className="wrap grid gap-5 py-14">
          <h2 className="font-display text-4xl">Get Her Bloom</h2>
          <StoreLinks />
          <p className="max-w-[60ch]">
            The dates are guesses. Never use Her Bloom to prevent or plan a pregnancy. If something worries you, tell an
            adult you trust or a doctor.
          </p>
        </div>
      </section>
    </>
  );
}
