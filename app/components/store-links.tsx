import { APP_STORE_URL, PLAY_STORE_URL } from "~/content/site";

const STORES = [
  { name: "App Store", device: "iPhone", url: APP_STORE_URL },
  { name: "Google Play", device: "Android", url: PLAY_STORE_URL },
];

export function StoreLinks() {
  const live = STORES.filter((s) => s.url);
  const soon = STORES.filter((s) => !s.url);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {live.map(({ name, url }) => (
        <a
          key={name}
          href={url!}
          className="flex min-h-13 items-center rounded-full bg-primary px-6 font-bold text-on-primary hover:underline"
        >
          Get it on {name === "App Store" ? "the App Store" : name}
        </a>
      ))}
      {soon.length > 0 && (
        <p className="font-bold">Coming soon for {soon.map((s) => s.device).join(" and ")}.</p>
      )}
    </div>
  );
}
