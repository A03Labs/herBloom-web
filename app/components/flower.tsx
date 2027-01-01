import { cycleDays, petalPath, petalWidth } from "~/lib/petals";

type FlowerProps = { petals?: number; width?: number; color?: string; center?: string; className?: string };

/** The app's flower. Always decorative. */
export function Flower({
  petals = 5,
  width = 0.95,
  color = "var(--primary)",
  center = "#FFC93C",
  className,
}: FlowerProps) {
  const path = petalPath(4, 48, petalWidth(petals, 4, 48) * width);
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      {Array.from({ length: petals }, (_, i) => (
        <path key={i} d={path} fill={color} transform={`rotate(${(360 / petals) * i})`} />
      ))}
      <circle r={12} fill={center} />
    </svg>
  );
}

const TODAY = 9;
const OUTER = { period: 142, guess: 126, plain: 112 };
const DAYS = cycleDays(TODAY, 5, 25, 31);
const WIDTH = petalWidth(DAYS.length, 40, OUTER.plain) * 1.12;
// Today goes last, on top of its neighbours.
const ORDER = [...DAYS.keys()].filter((i) => i !== TODAY).concat(TODAY);
const FILL = { period: "fill-primary", guess: "fill-accent", plain: "fill-petal" };

/** The flower from the app's Today screen: one petal per day, clockwise from the top. */
export function CycleFlower({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-152 -152 304 304"
      role="img"
      aria-label="A cycle drawn as a flower, on day 10. Five long petals are period days, one yellow petal is today, and seven green petals are when the next period is most likely."
      className={className}
    >
      {ORDER.map((i) => {
        const today = i === TODAY;
        return (
          <path
            key={i}
            d={petalPath(40, today ? 148 : OUTER[DAYS[i]], today ? WIDTH * 1.2 : WIDTH)}
            transform={`rotate(${((360 / DAYS.length) * i).toFixed(2)})`}
            className={today ? "fill-sun stroke-text" : `${FILL[DAYS[i]]} stroke-primary-soft`}
            strokeWidth={today ? 3 : 1.5}
            fillOpacity={DAYS[i] === "plain" && i > TODAY ? 0.55 : 1}
          />
        );
      })}
      <circle r={50} className="fill-sun" />
      <text textAnchor="middle" y={-14} className="fill-ink font-sans text-[15px] font-semibold">
        Day
      </text>
      <text textAnchor="middle" y={26} className="fill-ink font-display text-[42px]">
        {TODAY + 1}
      </text>
    </svg>
  );
}
