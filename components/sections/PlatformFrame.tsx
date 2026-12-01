"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/*
  "One build, three doors": the hero's signature element.
  A single browser frame with a tab per surface of a platform. The screens are
  schematic illustrations (no client data), drawn with plain elements so they
  stay crisp, themeable and weightless.
*/

type Door = {
  id: string;
  label: string;
  path: string;
  who: string;
  does: string;
  screen: ReactNode;
};

const bar = (w: string, extra = "") => (
  <span className={`block h-2 rounded-full bg-heading/15 ${extra}`} style={{ width: w }} />
);

function PublicScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line/70 px-4 py-2.5">
        <span className="h-2.5 w-14 rounded-full bg-heading/40" />
        <span className="flex gap-2">{bar("1.75rem")}{bar("1.75rem")}{bar("1.75rem")}</span>
      </div>
      <div className="relative flex-1 overflow-hidden px-5 pt-6">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,var(--brand-deep),transparent_70%)] opacity-70" />
        <div className="relative">
          <span className="block h-3.5 w-3/5 rounded-full bg-heading/70" />
          <span className="mt-2 block h-3.5 w-2/5 rounded-full bg-heading/70" />
          <div className="mt-5 flex max-w-[85%] items-center gap-2 rounded-full border border-line bg-bg/80 py-1.5 pl-3 pr-1.5">
            <span className="text-[0.6rem] text-muted">Where are you travelling?</span>
            <span className="ml-auto rounded-full bg-accent-fill px-2.5 py-1 text-[0.55rem] font-medium text-on-accent">
              Search
            </span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-md border border-line/70 bg-surface p-1.5">
                <span className="block aspect-[4/3] rounded-sm bg-gradient-to-br from-brand-deep to-surface-2" />
                <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-heading/25" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SideNav({ items, active = 0 }: { items: number; active?: number }) {
  return (
    <div className="flex w-[22%] flex-col gap-2 border-r border-line/70 p-3">
      <span className="mb-2 h-2.5 w-10 rounded-full bg-heading/40" />
      {Array.from({ length: items }, (_, i) => (
        <span
          key={i}
          className={`block h-2 rounded-full ${i === active ? "w-4/5 bg-accent" : "w-3/5 bg-heading/15"}`}
        />
      ))}
    </div>
  );
}

const statusStyles: Record<string, string> = {
  "In review": "bg-heading/10 text-text",
  Approved: "bg-accent-soft text-accent",
  "Docs needed": "bg-brand-deep/50 text-heading",
};

function DashboardScreen() {
  const rows = ["In review", "Approved", "Docs needed", "Approved", "In review", "Approved"];
  return (
    <div className="flex h-full">
      <SideNav items={5} />
      <div className="flex flex-1 flex-col p-4">
        <div className="grid grid-cols-3 gap-2">
          {["Applications", "Payments", "Documents"].map((t) => (
            <div key={t} className="rounded-md border border-line/70 bg-surface p-2">
              <span className="text-[0.55rem] text-muted">{t}</span>
              {bar("60%", "mt-1.5 bg-heading/40")}
            </div>
          ))}
        </div>
        <ul className="mt-3 flex flex-1 flex-col justify-around divide-y divide-line/60 rounded-md border border-line/70 bg-surface">
          {rows.map((status, i) => (
            <li key={i} className="flex items-center gap-3 px-2.5 py-2">
              <span className="size-4 rounded-full bg-heading/15" />
              {bar("38%")}
              <span className={`ml-auto rounded-full px-2 py-0.5 text-[0.5rem] font-medium ${statusStyles[status]}`}>
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AdminScreen() {
  const heights = [40, 65, 50, 80, 58, 90, 72];
  return (
    <div className="flex h-full">
      <SideNav items={7} active={2} />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-end justify-between">
          <span className="text-[0.6rem] text-muted">Bookings this week</span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[0.5rem] text-text">Export</span>
        </div>
        <div className="mt-2 flex h-[38%] items-end gap-1.5 rounded-md border border-line/70 bg-surface p-2">
          {heights.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === 5 ? "bg-accent" : "bg-brand-deep"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-1 flex-col justify-around rounded-md border border-line/70 bg-surface">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="grid grid-cols-[1.4fr_1fr_0.8fr] items-center gap-3 border-b border-line/60 px-2.5 py-2 last:border-0">
              {bar("80%")}
              {bar("60%")}
              <span className="justify-self-end text-[0.5rem] text-accent">Edit</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const doors: Door[] = [
  {
    id: "public",
    label: "Public site",
    path: "/",
    who: "Your customers",
    does: "Find a destination, check what they need and apply or enquire.",
    screen: <PublicScreen />,
  },
  {
    id: "dashboard",
    label: "Agent dashboard",
    path: "/dashboard",
    who: "Agents and customers",
    does: "Track every application, payment and document in real time.",
    screen: <DashboardScreen />,
  },
  {
    id: "admin",
    label: "Admin",
    path: "/admin",
    who: "You, the owner",
    does: "Manage content, orders, users and reports without a developer.",
    screen: <AdminScreen />,
  },
];

export function PlatformFrame() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const door = doors[active];

  // WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump to ends.
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % doors.length,
      ArrowLeft: (active - 1 + doors.length) % doors.length,
      Home: 0,
      End: doors.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    setActive(keys[e.key]);
    tabRefs.current[keys[e.key]]?.focus();
  }

  return (
    <figure className="relative">
      {/* purple glow behind the frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(45%_45%_at_70%_30%,color-mix(in_oklab,var(--glow-blue)_18%,transparent),transparent_70%),radial-gradient(60%_60%_at_60%_40%,var(--violet),transparent_75%)] opacity-40 blur-2xl dark:opacity-60"
      />
      <div className="edge overflow-hidden rounded-[var(--radius-lg)] bg-bg [--edge-fill:var(--bg)] shadow-[0_40px_80px_-40px_color-mix(in_oklab,var(--brand-deep)_70%,transparent)]">
        <div
          role="tablist"
          aria-label="Parts of a platform build"
          onKeyDown={onKeyDown}
          className="flex gap-1 overflow-x-auto border-b border-line bg-surface p-1.5 [scrollbar-width:none]"
        >
          {doors.map((d, i) => (
            <button
              key={d.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${d.id}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium text-muted transition-colors duration-300 hover:text-heading aria-selected:bg-bg aria-selected:text-heading"
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-b border-line px-4 py-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
          </span>
          <span className="ml-2 flex-1 truncate rounded-full bg-surface px-3 py-1 text-[0.7rem] text-muted">
            yourbrand.com{door.path}
          </span>
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${door.id}`}
          className="aspect-[16/10] bg-bg"
        >
          <p className="sr-only">
            Illustration of the {door.label.toLowerCase()}, used by {door.who.toLowerCase()}. {door.does}
          </p>
          <div key={door.id} aria-hidden="true" className="h-full animate-[door-in_0.5s_var(--ease-out)]">
            {door.screen}
          </div>
        </div>
      </div>

      <figcaption className="mt-5 grid gap-1 text-sm sm:grid-cols-[11rem_1fr]">
        <span className="text-heading">{door.who}</span>
        <span className="text-text">{door.does}</span>
      </figcaption>
    </figure>
  );
}
