/**
 * Weeklark, a dashboard widget for the week ahead, as a narrow card: the week
 * of 12 to 18 October 2026 as a strip of seven day buttons (a weekday letter,
 * the date, up to three marks and a count) with Wednesday 14 October ringed as
 * today. Choosing a day lists its events under the strip and draws a load bar
 * for 08:00 to 18:00 whose booked stretches are foreground weights, with the
 * sum in words ("4 h 30 booked, 5 h 30 free") worked out from the events.
 * Previous, next and Today page across three typed weeks. The strip is a
 * native radio group, so the arrow keys move between days. Nothing is saved.
 */
"use client";

import {
  CalendarOffIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { type CSSProperties, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Guides } from "@/components/ui/guides";

/** "Now" for the whole block: nothing here reads the clock. A Wednesday. */
const AS_OF = "2026-10-14T09:30:00Z";
const TODAY = AS_OF.slice(0, 10);
const DAY_MS = 86_400_000;

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const utc = (day: string) =>
  Date.UTC(
    Number(day.slice(0, 4)),
    Number(day.slice(5, 7)) - 1,
    Number(day.slice(8, 10))
  );
const isoOf = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const addDays = (day: string, count: number) =>
  isoOf(utc(day) + count * DAY_MS);
/** Monday is 0. */
const weekday = (day: string) => (new Date(utc(day)).getUTCDay() + 6) % 7;
/** "Thursday 15 October". */
const dayName = (day: string) =>
  `${WEEKDAYS[weekday(day)]} ${Number(day.slice(8, 10))} ${
    MONTHS[Number(day.slice(5, 7)) - 1]
  }`;
/** "Thu 15 Oct". */
const dayShort = (day: string) =>
  `${WEEKDAYS[weekday(day)].slice(0, 3)} ${Number(day.slice(8, 10))} ${MONTHS[
    Number(day.slice(5, 7)) - 1
  ].slice(0, 3)}`;

/** Fades and lifts in on first paint; still under reduced motion. */
const ENTER =
  "transition-[opacity,translate] duration-500 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none";

type MarkKind = "solid" | "ring" | "diamond" | "bar" | "hatch";

const markClass = (mark: MarkKind) => {
  if (mark === "solid") {
    return "size-2 rounded-full bg-foreground";
  }
  if (mark === "ring") {
    return "size-2 rounded-full ring-[1.5px] ring-foreground ring-inset";
  }
  if (mark === "diamond") {
    return "size-1.5 rotate-45 bg-foreground";
  }
  if (mark === "bar") {
    return "h-1.5 w-3 rounded-[1px] bg-foreground/55";
  }
  return "size-2 rounded-[1px] bg-[repeating-linear-gradient(135deg,color-mix(in_oklab,var(--foreground)_55%,transparent)_0_1px,transparent_1px_3px)] ring-1 ring-foreground/40 ring-inset";
};

/** One mark of the kit; the word beside it carries the meaning. */
const MarkDot = ({ mark }: { mark: MarkKind }) => (
  <span
    aria-hidden="true"
    className={cn("inline-block shrink-0", markClass(mark))}
  />
);

interface Kind {
  id: string;
  mark: MarkKind;
  word: string;
}

const KINDS: Kind[] = [
  { id: "meeting", mark: "solid", word: "Meeting" },
  { id: "personal", mark: "ring", word: "Personal" },
  { id: "deadline", mark: "diamond", word: "Deadline" },
  { id: "errand", mark: "bar", word: "Errand" },
  { id: "focus", mark: "hatch", word: "Focus" },
];

const FIRST_KIND: Kind = { id: "meeting", mark: "solid", word: "Meeting" };
const kindOf = (id: string) =>
  KINDS.find((item) => item.id === id) ?? FIRST_KIND;

interface CalEvent {
  date: string;
  end: string;
  id: string;
  kind: string;
  place: string;
  start: string;
  title: string;
}

/** `date|start|end|kind|title|place`, parsed once at module scope. */
const LINES_DATA = [
  "2026-10-05|09:00|10:00|meeting|Stand-up|Front room",
  "2026-10-06|11:00|12:30|focus|Report draft|Desk",
  "2026-10-07|15:00|16:00|meeting|Partner call|Video",
  "2026-10-09|10:00|10:30|errand|Post office|High Street",
  "2026-10-12|09:00|10:00|meeting|Stand-up|Front room",
  "2026-10-12|13:00|15:00|focus|Quarterly figures|Desk",
  "2026-10-13|08:30|09:00|errand|School run|Ashby Primary",
  "2026-10-13|10:00|12:00|meeting|Supplier call|Video",
  "2026-10-13|14:00|15:00|meeting|Design review|Studio B",
  "2026-10-13|16:00|16:30|deadline|Invoice due|Desk",
  "2026-10-14|09:00|10:00|meeting|Weekly planning|Front room",
  "2026-10-14|11:00|12:30|focus|Writing block|Desk",
  "2026-10-14|13:30|14:30|personal|Dentist|Ashby Dental",
  "2026-10-14|16:00|17:00|meeting|Client workshop|Studio B",
  "2026-10-15|10:00|11:00|meeting|Hiring sync|Video",
  "2026-10-15|14:00|16:00|focus|Prototype pass|Desk",
  "2026-10-15|15:30|16:30|meeting|Intro call|Phone",
  "2026-10-16|09:30|10:30|meeting|Weekly review|Front room",
  "2026-10-16|11:00|11:30|errand|Post office|High Street",
  "2026-10-16|15:00|16:00|personal|Drinks with Ines|Canal Street",
  "2026-10-17|10:00|11:00|personal|Market|High Street",
  "2026-10-19|09:00|10:00|meeting|Stand-up|Front room",
  "2026-10-19|13:00|14:00|deadline|Grant form due|Desk",
  "2026-10-21|10:00|12:00|focus|Deep work|Desk",
  "2026-10-22|14:00|15:00|meeting|Quarter plan|Studio B",
];

const parseEvent = (line: string, index: number): CalEvent => ({
  date: line.split("|").at(0) ?? "",
  end: line.split("|").at(2) ?? "",
  id: `e${index}`,
  kind: line.split("|").at(3) ?? "meeting",
  place: line.split("|").at(5) ?? "",
  start: line.split("|").at(1) ?? "",
  title: line.split("|").at(4) ?? "",
});

const EVENTS = LINES_DATA.map((line, index) => parseEvent(line, index));

const FIRST_WEEK = "2026-10-05";
const LAST_WEEK = "2026-10-19";
const WEEKS = [FIRST_WEEK, "2026-10-12", LAST_WEEK];
const WEEK_DAYS = [0, 1, 2, 3, 4, 5, 6];
const TICKS = ["08", "10", "12", "14", "16", "18"];

/** The day the load bar covers, in minutes. */
const OPEN = 480;
const CLOSE = 1080;

const toMin = (clock: string) =>
  Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5));
const plural = (count: number, word: string) =>
  count === 1 ? `1 ${word}` : `${count} ${word}s`;

const eventsOn = (day: string) => EVENTS.filter((event) => event.date === day);

interface Run {
  end: number;
  start: number;
}

/** Booked stretches inside 08:00 to 18:00, with overlaps folded into one. */
const runsOf = (day: string): Run[] => {
  const sorted = eventsOn(day)
    .map((event) => ({
      end: Math.min(toMin(event.end), CLOSE),
      start: Math.max(toMin(event.start), OPEN),
    }))
    .filter((run) => run.end > run.start)
    .sort((a, b) => a.start - b.start);
  const runs: Run[] = [];
  for (const run of sorted) {
    const last = runs.at(-1);
    if (last && run.start <= last.end) {
      last.end = Math.max(last.end, run.end);
    } else {
      runs.push({ end: run.end, start: run.start });
    }
  }
  return runs;
};

const bookedOf = (day: string) =>
  runsOf(day).reduce((sum, run) => sum + run.end - run.start, 0);

/** "4 h 30", "1 h", "45 min". */
const lengthWord = (minutes: number) => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  return minutes % 60 === 0
    ? `${minutes / 60} h`
    : `${Math.floor(minutes / 60)} h ${minutes % 60}`;
};

const loadWord = (day: string) =>
  `${lengthWord(bookedOf(day))} booked, ${lengthWord(
    CLOSE - OPEN - bookedOf(day)
  )} free`;

const runStyle = (run: Run) =>
  ({
    "--at": `${((run.start - OPEN) / (CLOSE - OPEN)) * 100}%`,
    "--len": `${((run.end - run.start) / (CLOSE - OPEN)) * 100}%`,
  } as CSSProperties);

const overlapCount = (day: string) =>
  eventsOn(day).filter((event) =>
    eventsOn(day).some(
      (other) =>
        other.id !== event.id &&
        toMin(other.start) < toMin(event.end) &&
        toMin(other.end) > toMin(event.start)
    )
  ).length;

const weekLabel = (week: string) =>
  `${Number(week.slice(8, 10))}–${Number(
    addDays(week, 6).slice(8, 10)
  )} ${MONTHS[Number(week.slice(5, 7)) - 1].slice(0, 3)}`;

const dayLabel = (day: string) =>
  `${dayName(day)}${day === TODAY ? ", today" : ""}, ${plural(
    eventsOn(day).length,
    "event"
  )}`;

/** One day of the strip: a native radio inside a label, so the arrow keys work. */
const DayCell = ({
  day,
  onChoose,
  picked,
}: {
  day: string;
  onChoose: (day: string) => void;
  picked: boolean;
}) => (
  <label
    className={cn(
      "relative flex h-[4.75rem] min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-md px-0 py-1 text-center transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_4%,var(--card))] has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:transition-none",
      picked &&
        "bg-[color-mix(in_oklab,var(--foreground)_7%,var(--card))] shadow-[inset_0_-2px_0_var(--foreground)]"
    )}
  >
    <input
      checked={picked}
      className="peer sr-only"
      name="week-day"
      onChange={() => onChoose(day)}
      type="radio"
      value={day}
    />
    <span className="sr-only">{dayLabel(day)}</span>
    <span
      aria-hidden="true"
      className="flex min-w-0 flex-col items-center gap-1"
    >
      <span className="text-muted-foreground text-xs">
        {WEEKDAYS[weekday(day)].slice(0, 1)}
      </span>
      <span
        className={cn(
          "min-w-6 rounded-full text-center font-semibold text-sm tabular-nums",
          day === TODAY && "ring-1 ring-foreground"
        )}
      >
        <bdi>{Number(day.slice(8, 10))}</bdi>
      </span>
      <span className="flex h-2 items-center gap-0.5">
        {eventsOn(day)
          .slice(0, 3)
          .map((event) => (
            <MarkDot key={event.id} mark={kindOf(event.kind).mark} />
          ))}
      </span>
      <span className="text-muted-foreground text-xs tabular-nums">
        <bdi>{eventsOn(day).length}</bdi>
      </span>
    </span>
  </label>
);

const EventRow = ({ event }: { event: CalEvent }) => (
  <li className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-3 px-5 py-2.5 sm:px-6">
    <p className="pt-0.5 text-muted-foreground text-xs tabular-nums" dir="ltr">
      {event.start}–{event.end}
    </p>
    <div className="flex min-w-0 flex-col gap-0.5">
      <p className="truncate font-medium text-sm">
        <bdi>{event.title}</bdi>
      </p>
      <p className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs">
        <MarkDot mark={kindOf(event.kind).mark} />
        <span>{kindOf(event.kind).word}</span>
        <span aria-hidden="true">·</span>
        <span className="truncate">
          <bdi>{event.place}</bdi>
        </span>
      </p>
    </div>
  </li>
);

const CalendarCompactWeek = () => {
  const [week, setWeek] = useState(1);
  const [day, setDay] = useState(TODAY);
  const [note, setNote] = useState("");
  const first = WEEKS[week];
  const events = eventsOn(day);
  const clashes = overlapCount(day);

  const choose = (next: string) => {
    setDay(next);
    setNote(
      `${dayShort(next)}: ${plural(eventsOn(next).length, "event")}, ${loadWord(
        next
      )}.`
    );
  };
  const turn = (step: number) => {
    const next = week + step;
    if (next < 0 || next >= WEEKS.length) {
      setNote(
        `${weekLabel(first)} is the ${
          step < 0 ? "first" : "last"
        } week in this demo.`
      );
      return;
    }
    setWeek(next);
    setDay(addDays(day, step * 7));
    setNote(`Week of ${weekLabel(WEEKS[next])}.`);
  };
  const toToday = () => {
    setWeek(1);
    setDay(TODAY);
    setNote(`Back to ${dayShort(TODAY)}, today in this demo.`);
  };

  return (
    <section className="w-full px-4 py-8 sm:px-6 md:py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        <header className={cn("flex flex-col gap-1", ENTER)}>
          <h2 className="text-balance font-semibold text-xl tracking-tight">
            The week ahead
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            Weeklark sits on a dashboard and shows the week as seven days, so
            you can see which one has room before you say yes.
          </p>
        </header>

        <div className={cn("relative bg-card delay-75", ENTER)}>
          <Guides extend="sm" marks="corners" />
          <p aria-live="polite" className="sr-only" role="status">
            {note}
          </p>

          <div className="flex items-center gap-2 px-5 py-3 sm:px-6">
            <h3 className="me-auto font-semibold text-base tracking-tight">
              <bdi>{weekLabel(first)}</bdi>
            </h3>
            <Button
              aria-disabled={first === FIRST_WEEK}
              aria-label={
                first === FIRST_WEEK
                  ? "Previous week"
                  : `Previous week, ${weekLabel(WEEKS[week - 1])}`
              }
              className="aria-disabled:pointer-events-auto aria-disabled:opacity-50"
              onClick={() => turn(-1)}
              size="icon-sm"
              variant="outline"
            >
              <ChevronLeftIcon
                aria-hidden="true"
                className="rtl:-scale-x-100"
              />
            </Button>
            <Button
              aria-disabled={first === LAST_WEEK}
              aria-label={
                first === LAST_WEEK
                  ? "Next week"
                  : `Next week, ${weekLabel(WEEKS[week + 1])}`
              }
              className="aria-disabled:pointer-events-auto aria-disabled:opacity-50"
              onClick={() => turn(1)}
              size="icon-sm"
              variant="outline"
            >
              <ChevronRightIcon
                aria-hidden="true"
                className="rtl:-scale-x-100"
              />
            </Button>
            <Button onClick={toToday} size="sm" variant="outline">
              Today
            </Button>
          </div>

          <div className="relative px-3 pb-3 sm:px-4">
            <Guides marks="top" rules="top" sides={false} />
            <fieldset className="pt-3">
              <legend className="sr-only">
                Day of the week of {weekLabel(first)}
              </legend>
              <div className="grid grid-cols-7 gap-0.5" dir="ltr">
                {WEEK_DAYS.map((offset) => (
                  <DayCell
                    day={addDays(first, offset)}
                    key={offset}
                    onChoose={choose}
                    picked={addDays(first, offset) === day}
                  />
                ))}
              </div>
            </fieldset>
          </div>

          <div className="relative">
            <Guides marks="top" rules="top" sides={false} />
            <div className="flex items-baseline justify-between gap-3 px-5 pt-4 sm:px-6">
              <h3 className="font-semibold text-base tracking-tight">
                <bdi>{dayName(day)}</bdi>
              </h3>
              <p className="text-muted-foreground text-xs">
                <bdi>{plural(events.length, "event")}</bdi>
              </p>
            </div>
            <div className="flex min-h-[12rem] flex-col pt-2 pb-2">
              <ul className="divide-y">
                {events.map((event) => (
                  <EventRow event={event} key={event.id} />
                ))}
              </ul>
              {events.length === 0 ? (
                <Empty className="flex-1 gap-3 p-6">
                  <EmptyHeader className="gap-2">
                    <EmptyMedia variant="icon">
                      <CalendarOffIcon aria-hidden="true" />
                    </EmptyMedia>
                    <EmptyTitle>Nothing planned</EmptyTitle>
                    <EmptyDescription className="text-xs">
                      The whole day is free. Choose another day above.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              ) : null}
            </div>
          </div>

          <div className="relative flex flex-col gap-2 px-5 py-4 sm:px-6">
            <Guides marks="top" rules="top" sides={false} />
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-medium text-sm">Load, 08:00 to 18:00</h3>
              <p className="text-muted-foreground text-xs">
                <bdi>{loadWord(day)}</bdi>
              </p>
            </div>
            <div dir="ltr">
              <div
                aria-hidden="true"
                className="relative h-3 overflow-hidden rounded-sm border bg-background"
              >
                {runsOf(day).map((run) => (
                  <span
                    className="absolute inset-y-0 start-(--at) w-(--len) bg-foreground/70"
                    key={run.start}
                    style={runStyle(run)}
                  />
                ))}
              </div>
              <ol
                aria-hidden="true"
                className="mt-1 flex justify-between text-muted-foreground text-xs tabular-nums"
              >
                {TICKS.map((tick) => (
                  <li key={tick}>{tick}</li>
                ))}
              </ol>
            </div>
            <p className="min-h-4 text-muted-foreground text-xs">
              <bdi className={cn(clashes === 0 && "invisible")}>
                {clashes === 0
                  ? "No overlaps"
                  : `${plural(
                      clashes,
                      "event"
                    )} overlap, counted once in the bar.`}
              </bdi>
            </p>
          </div>

          <div className="relative px-5 py-3 sm:px-6">
            <Guides marks="top" rules="top" sides={false} />
            <ul
              aria-label="Categories"
              className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs"
            >
              {KINDS.map((kind) => (
                <li className="flex items-center gap-1.5" key={kind.id}>
                  <MarkDot mark={kind.mark} />
                  {kind.word}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
