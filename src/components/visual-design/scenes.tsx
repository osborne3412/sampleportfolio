import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { GalleryId } from "@/data/portfolio";

/*
 * One looping scene per gallery card. Markup is here, timing is in gallery.css.
 * Positions are percentages of the screen image, so scenes scale with the card.
 */

const screens = {
  orders: [2000, 1250],
  menu: [720, 1558],
  "menu-sheet": [720, 1558],
  account: [720, 1558],
  "sales-light": [514, 2000],
  "sales-dark": [534, 2000],
  offers: [703, 2000],
  "lending-home": [204, 1118],
  "invest-home": [924, 2000],
  "invest-goal": [720, 1558],
  "invest-calculator": [720, 1558],
  "invest-rewards": [720, 1558],
  "sip-email": [1100, 1410],
  "device-manager": [720, 1558],
  scan: [720, 1558],
} satisfies Record<string, [number, number]>;

type ScreenName = keyof typeof screens;
type Box = { x: number; y: number; w: number; h: number };

const percent = (value: number) => `${(value * 100).toFixed(3)}%`;

function Screen({ name, className, style }: { name: ScreenName; className?: string; style?: CSSProperties }) {
  const [width, height] = screens[name];
  return (
    <Image
      src={`/visual-design/${name}.webp`}
      alt=""
      width={width}
      height={height}
      draggable={false}
      className={["block h-auto w-full max-w-none select-none", className].filter(Boolean).join(" ")}
      style={style}
    />
  );
}

/** A piece of a screen, laid exactly over the original so it can lift off it. Box is in 0–1 units. */
function Piece({ name, box, className }: { name: ScreenName; box: Box; className: string }) {
  return (
    <div
      className={`absolute overflow-hidden ${className}`}
      style={{ left: percent(box.x), top: percent(box.y), width: percent(box.w), height: percent(box.h) }}
    >
      <Screen
        name={name}
        className="absolute"
        style={{ width: percent(1 / box.w), left: percent(-box.x / box.w), top: percent(-box.y / box.h) }}
      />
    </div>
  );
}

function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`phone ${className}`}>{children}</div>;
}

function Tap({ className, x, y }: { className: string; x: number; y: number }) {
  return <span className={`tap ${className}`} style={{ left: `${x}%`, top: `${y}%` }} />;
}

/** The camera pulls back from one screen to the whole product, then visits others. */
function OrdersScene() {
  return (
    <div className="wall">
      <Screen name="sales-dark" className="wall-item" style={{ left: "-76cqw", top: "-20cqw", width: "30cqw" }} />
      <Screen name="menu" className="wall-item" style={{ left: "-40cqw", top: "-6cqw", width: "34cqw" }} />
      <Screen name="orders" className="wall-item" style={{ left: 0, top: 0, width: "100cqw" }} />
      <Screen name="account" className="wall-item" style={{ left: "106cqw", top: "-6cqw", width: "34cqw" }} />
      <Screen name="sales-light" className="wall-item" style={{ left: "146cqw", top: "-20cqw", width: "30cqw" }} />
    </div>
  );
}

/** Tap a dish, the sheet slides up, tick an ingredient, add it to the order. */
function MenuScene() {
  return (
    <Phone>
      <Screen name="menu" />
      <div className="menu-dim" />
      <Tap className="tap-dish" x={50} y={33} />
      <div className="menu-sheet">
        <Screen name="menu-sheet" className="absolute bottom-0" />
        <span className="menu-check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6.5 12.5 3.5 3.5 7.5-8" />
          </svg>
        </span>
        <Tap className="tap-check" x={11.7} y={61.2} />
        <Tap className="tap-add" x={50} y={88.7} />
      </div>
    </Phone>
  );
}

/** Tap Virus Scan, the scan screen slides in, the ring fills and steps complete. */
function ScanScene() {
  return (
    <Phone>
      <Screen name="device-manager" />
      <Tap className="tap-scan" x={27} y={35.5} />
      <div className="scan-screen">
        <Screen name="scan" />
        <svg viewBox="0 0 924 2000" className="absolute inset-0 size-full" fill="none" strokeWidth="36">
          <defs>
            <linearGradient id="scan-ring" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#6fc97a" />
              <stop offset="1" stopColor="#3fd447" />
            </linearGradient>
          </defs>
          <circle cx="464" cy="501" r="189" stroke="#fff" strokeOpacity="0.8" />
          <circle
            className="scan-arc"
            cx="464"
            cy="501"
            r="189"
            pathLength="100"
            stroke="url(#scan-ring)"
            strokeLinecap="round"
            transform="rotate(-90 464 501)"
          />
        </svg>
        <span className="scan-number" />
        {[0, 1, 2].map((row) => (
          <span key={row} className="scan-cover" style={{ top: percent((925 + row * 172) / 2000), animationName: `scan-row-${row}` }} />
        ))}
      </div>
    </Phone>
  );
}

/** Two long pages scroll past each other, then one offer lifts off the page. */
function LendingScene() {
  return (
    <>
      <div className="page lending-home">
        <Screen name="lending-home" />
      </div>
      <div className="page lending-offers">
        <Screen name="offers" className="lending-blur" />
        <Piece name="offers" className="piece lending-piece" box={{ x: 0.0655, y: 0.3755, w: 0.869, h: 0.2845 }} />
      </div>
    </>
  );
}

/** The camera drops from the headline to the fund table, which lifts forward. */
function EmailScene() {
  return (
    <div className="page email-page">
      <Screen name="sip-email" className="email-blur" />
      <Piece name="sip-email" className="piece email-piece" box={{ x: 0.0532, y: 0.403, w: 0.8936, h: 0.246 }} />
    </div>
  );
}

/** Light and dark versions scroll in opposite directions. */
function SalesScene() {
  return (
    <>
      <div className="page sales-column sales-light">
        <Screen name="sales-light" />
      </div>
      <div className="page sales-column sales-dark">
        <Screen name="sales-dark" />
      </div>
    </>
  );
}

/** One screen settles into place between guides, then the rest of the flow joins it. */
function InvestScene() {
  return (
    <div className="flow">
      <Phone className="flow-goal">
        <Screen name="invest-goal" />
      </Phone>
      <div className="flow-main">
        <Phone>
          <Screen name="invest-home" />
        </Phone>
        <span className="guides">
          <i /> <i /> <i /> <i />
          <b>393 × 852</b>
        </span>
      </div>
      <Phone className="flow-calculator">
        <Screen name="invest-calculator" />
      </Phone>
      <Phone className="flow-rewards">
        <Screen name="invest-rewards" />
      </Phone>
    </div>
  );
}

export const scenes: Record<GalleryId, () => ReactNode> = {
  orders: OrdersScene,
  menu: MenuScene,
  scan: ScanScene,
  lending: LendingScene,
  email: EmailScene,
  sales: SalesScene,
  invest: InvestScene,
};
