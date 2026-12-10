"use client";

import * as React from "react";
import Image from "next/image";
import ProfileAvatar from "@/components/ProfileAvatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipGroup } from "@/components/ui/tooltip";
import { EVENTS, projectImageUrl, type DemoEvent } from "@/data/events";
import { ATTENDEES } from "@/data/people";
import { Tweet } from "react-tweet";
import type { TabId } from "./BottomDock";

/** Stable per-browser id so likes survive reloads and can be undone. */
function visitorId(): string {
  let id = localStorage.getItem("dm-visitor-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("dm-visitor-id", id);
  }
  return id;
}

function LikeButton({
  count,
  liked,
  onToggle,
}: {
  count: number;
  liked: boolean;
  onToggle: () => void;
}) {
  return (
    <Tooltip content={liked ? "Unlike project" : "Like project"} hoverable={false}>
      <button
        type="button"
        onClick={onToggle}
        aria-label={liked ? "Unlike project" : "Like project"}
        aria-pressed={liked}
        className={`flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.08] px-3.5 py-2 text-sm font-medium transition-colors ${
          liked ? "text-[#EB5545]" : "text-[#D8D5D1] hover:text-white"
        }`}
      >
        <svg viewBox="0 0 16 16" className="size-[15px]" aria-hidden>
          <path
            d="M8 13.8 2.9 8.9a3.4 3.4 0 0 1 0-4.9 3.6 3.6 0 0 1 5 0l.1.1.1-.1a3.6 3.6 0 0 1 5 0 3.4 3.4 0 0 1 0 4.9L8 13.8Z"
            fill="currentColor"
          />
        </svg>
        {count}
      </button>
    </Tooltip>
  );
}

/** Tight grid of everyone who came to this month's dinner. */
function AttendeeGrid({ eventId }: { eventId: string }) {
  const attendees = React.useMemo(
    () => ATTENDEES.filter((a) => a.editions.includes(eventId)),
    [eventId]
  );
  if (attendees.length === 0) return null;
  const triggerClassName =
    "group relative flex justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDEAE6]";
  return (
    <TooltipGroup>
      <div className="grid grid-cols-6 gap-x-2 gap-y-2.5">
        {attendees.map((person) => {
          const face = (
            <ProfileAvatar
              name={person.name}
              handle={person.handle}
              src={person.avatar}
              size={40}
              className="transition-transform duration-200 group-hover:scale-110"
            />
          );
          return (
            <Tooltip key={person.handle ?? person.name} content={person.name}>
              {person.handle ? (
                <a
                  href={`https://x.com/${person.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={person.name}
                  className={triggerClassName}
                >
                  {face}
                </a>
              ) : (
                <span tabIndex={0} aria-label={person.name} className={triggerClassName}>
                  {face}
                </span>
              )}
            </Tooltip>
          );
        })}
      </div>
    </TooltipGroup>
  );
}

function UpcomingEdition({ event, onJoin }: { event: DemoEvent; onJoin: () => void }) {
  const hasLineup = event.speakers.length > 0;
  const roster = event.rsvpNames ?? [];

  return (
    <div className={hasLineup || roster.length > 0 ? "flex flex-col gap-7 pb-24" : "flex h-full flex-col justify-center pb-20"}>
      <div className="flex flex-col items-center gap-3 text-center">
        {event.description?.map((paragraph) => (
          <p key={paragraph} className="max-w-[260px] text-sm leading-relaxed text-[#EDEAE6]">
            {paragraph}
          </p>
        ))}
        {!hasLineup && (
          <>
            <p className="max-w-[220px] text-sm leading-relaxed text-[#A5A19D]">
              The lineup isn&apos;t announced yet. Want to show what
              you&apos;ve been making with machines?
            </p>
            <button
              type="button"
              onClick={onJoin}
              className="text-sm font-medium text-[#A5A19D] underline underline-offset-4 transition-colors hover:text-white"
            >
              Demo at the next dinner
            </button>
          </>
        )}
      </div>
      {hasLineup && (
        <section aria-labelledby="scheduled-demos" className="space-y-2">
          <h3 id="scheduled-demos" className="text-sm font-medium text-white">Scheduled demos</h3>
          <ul className="divide-y divide-white/10 rounded-xl bg-white/[0.05] px-3">
            {event.speakers.map(({ name, handle, projectName, projectUrl, relatedWork }) => (
              <li key={handle} className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5 text-sm">
                <a href={`https://x.com/${handle}`} target="_blank" rel="noopener noreferrer" className="text-[#EDEAE6] hover:underline">
                  {name}
                </a>
                {projectUrl ? (
                  <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="text-[#A5A19D] underline underline-offset-4 hover:text-white">
                    {projectName ?? "Project"}
                  </a>
                ) : projectName ? (
                  <span className="text-[#A5A19D]">{projectName}</span>
                ) : relatedWork && (
                  <span className="text-xs text-[#A5A19D]">
                    Related work{" "}
                    <a href={relatedWork.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                      {relatedWork.name}
                    </a>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {roster.length > 0 && (
        <section aria-labelledby="event-rsvps" className="space-y-3">
          <h3 id="event-rsvps" className="text-sm font-medium text-white">
            Going on Luma ({roster.length})
          </h3>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm text-[#EDEAE6]">
            {roster.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden>
      <path
        d={direction === "left" ? "M10 3L5 8L10 13" : "M6 3L11 8L6 13"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PreviewTab({
  onNavigate,
}: {
  onNavigate: (tab: TabId) => void;
}) {
  // Open the latest edition with a published lineup or RSVP roster.
  const defaultIndex = EVENTS.findLastIndex(
    (event) => event.speakers.length > 0 || Boolean(event.rsvpNames?.length)
  );
  const [index, setIndex] = React.useState(defaultIndex === -1 ? EVENTS.length - 1 : defaultIndex);
  const event = EVENTS[index];
  const contentRef = React.useRef<HTMLDivElement>(null);
  const changeMonth = React.useCallback((direction: -1 | 1) => {
    setIndex((current) =>
      Math.max(0, Math.min(EVENTS.length - 1, current + direction))
    );
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        e.metaKey || e.ctrlKey || e.altKey || e.shiftKey ||
        !contentRef.current ||
        contentRef.current.closest("[inert]")
      ) {
        return;
      }

      const target = e.target;
      if (
        target instanceof Element &&
        target.closest(
          "input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='slider'], [role='combobox'], [role='listbox'], [role='menu'], [role='tablist']"
        )
      ) {
        return;
      }

      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      changeMonth(e.key === "ArrowLeft" ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [changeMonth]);

  // Public like counts, keyed by "eventId/handle". Every project shows at
  // least the 1 baseline like until the real counts load.
  const [likes, setLikes] = React.useState<{
    counts: Record<string, number>;
    liked: Set<string>;
  }>({ counts: {}, liked: new Set() });
  // Keys the visitor toggled this session — they win over a late-arriving
  // initial fetch, so a slow GET can't undo an optimistic like.
  const localTogglesRef = React.useRef(new Map<string, boolean>());

  React.useEffect(() => {
    let cancelled = false;
    fetch(`/api/likes?visitor=${visitorId()}`)
      .then((r) => r.json())
      .then((data: { counts: Record<string, number>; liked: string[] }) => {
        if (cancelled) return;
        const liked = new Set(data.liked);
        const counts = { ...data.counts };
        for (const [key, isLiked] of localTogglesRef.current) {
          if (isLiked && !liked.has(key)) {
            liked.add(key);
            counts[key] = (counts[key] ?? 1) + 1;
          } else if (!isLiked && liked.has(key)) {
            liked.delete(key);
            counts[key] = Math.max(1, (counts[key] ?? 1) - 1);
          }
        }
        setLikes({ counts, liked });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleLike = (key: string) => {
    const wasLiked = likes.liked.has(key);
    localTogglesRef.current.set(key, !wasLiked);
    // Optimistic flip; the POST response settles the real count.
    setLikes((prev) => {
      const liked = new Set(prev.liked);
      const counts = { ...prev.counts };
      if (wasLiked) liked.delete(key);
      else liked.add(key);
      counts[key] = Math.max(1, (counts[key] ?? 1) + (wasLiked ? -1 : 1));
      return { counts, liked };
    });
    fetch("/api/likes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key, visitor: visitorId(), liked: !wasLiked }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { count: number } | null) => {
        if (data)
          setLikes((prev) => ({
            ...prev,
            counts: { ...prev.counts, [key]: data.count },
          }));
      })
      .catch(() => {});
  };

  // Same round button style as the card's close button
  const navButtonClass =
    "flex size-9 items-center justify-center rounded-full bg-white/[0.06] text-[#A5A19D] transition-colors enabled:hover:text-white disabled:opacity-40";

  return (
    <div ref={contentRef} className="flex h-full min-h-0 flex-col overflow-hidden">
      <header className="relative shrink-0 px-5 pb-4 pt-5">
        {/* Only the title needs to clear the nav buttons; the venue line
            below them can use the full card width. */}
        <h2
          aria-live="polite"
          aria-atomic="true"
          className="pr-[120px] text-[15px] font-medium text-white"
        >
          {event.title}
        </h2>
        <p className="mt-1 text-sm text-[#A5A19D]">{event.venue}</p>
        {/* Pinned right so the buttons never shift with the title's width */}
        <TooltipGroup>
          <div className="absolute right-[54px] top-3.5 flex items-center gap-1.5">
            <Tooltip content="Previous month" shortcut="←">
              <button
                type="button"
                aria-label="Previous month"
                aria-keyshortcuts="ArrowLeft"
                disabled={index === 0}
                onClick={() => changeMonth(-1)}
                className={navButtonClass}
              >
                <Chevron direction="left" />
              </button>
            </Tooltip>
            <Tooltip content="Next month" shortcut="→">
              <button
                type="button"
                aria-label="Next month"
                aria-keyshortcuts="ArrowRight"
                disabled={index === EVENTS.length - 1}
                onClick={() => changeMonth(1)}
                className={navButtonClass}
              >
                <Chevron direction="right" />
              </button>
            </Tooltip>
          </div>
        </TooltipGroup>
      </header>

      {/* A fresh scroll container starts each month at the top. The header
          stays mounted so arrow-button focus is preserved. */}
      <ScrollArea
        key={event.id}
        className="recap-scroll-area min-h-0 flex-1"
        viewportClassName="dock-scroll-viewport overflow-x-hidden px-5 [&>div]:h-full"
      >
        {event.upcoming ? (
          <UpcomingEdition event={event} onJoin={() => onNavigate("join")} />
        ) : (
          <div className="flex flex-col gap-9 pb-24">
            {/* Data order, not like order — resorting after likes load made
                the cards jump around. */}
            {event.speakers.map((speaker) => {
              const projectImage = projectImageUrl(speaker);
              const likeKey = `${event.id}/${speaker.handle}`;
              return (
              <div key={speaker.handle} className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`https://x.com/${speaker.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-3"
                  >
                    <ProfileAvatar name={speaker.name} handle={speaker.handle} size={34} />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-white">
                        {speaker.name}
                      </div>
                      <div className="truncate text-[13px] text-[#A5A19D] transition-colors group-hover:text-white">
                        @{speaker.handle}
                      </div>
                    </div>
                  </a>
                  <LikeButton
                    count={likes.counts[likeKey] ?? 1}
                    liked={likes.liked.has(likeKey)}
                    onToggle={() => toggleLike(likeKey)}
                  />
                </div>
                {speaker.projectUrl && (
                  <a
                    href={speaker.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-xl bg-[#55524F] transition-opacity hover:opacity-90"
                  >
                    {projectImage ? (
                      <Image
                        src={projectImage}
                        alt={speaker.projectName ?? `${speaker.name}'s project`}
                        width={560}
                        height={344}
                        loading="lazy"
                        className="h-[172px] w-full object-cover"
                      />
                    ) : (
                      <div className="h-[172px] w-full" />
                    )}
                    {speaker.projectName && (
                      <p className="px-3 py-2 text-sm font-medium text-[#EDEAE6]">
                        {speaker.projectName}
                      </p>
                    )}
                  </a>
                )}
                {!speaker.projectUrl && speaker.projectName && (
                  <p className="text-sm font-medium text-[#EDEAE6]">
                    {speaker.projectName}
                  </p>
                )}
              </div>
              );
            })}

            {/* Testimonials from X about this dinner, rendered by react-tweet
                via our cached /api/tweet. Sit under the lineup so they read
                as featured, not after the attendee grid. */}
            {event.tweets && event.tweets.length > 0 && (
              <div
                data-theme="dark"
                // .tweet-list (globals.css) strips react-tweet's built-in
                // 1.5rem container margins so only our gap applies.
                className="tweet-list flex flex-col gap-3"
              >
                {event.tweets.map((url) => {
                  const id = url.match(/status(?:es)?\/(\d+)/)?.[1];
                  if (!id) return null;
                  return (
                    <Tweet key={id} id={id} apiUrl={`/api/tweet/${id}?images=local-v1`} />
                  );
                })}
              </div>
            )}

            <AttendeeGrid eventId={event.id} />

            {/* Featured photo from the dinner itself */}
            {event.featuredImage && (
              <Image
                src={event.featuredImage}
                alt={`Photo from ${event.title}`}
                width={560}
                height={344}
                loading="lazy"
                className="h-[172px] w-full rounded-xl bg-[#55524F] object-cover"
              />
            )}

            <div className="flex flex-col gap-2">
              <p className="text-center text-sm leading-relaxed text-[#A5A19D]">
                Want to be part of it?{" "}
                <button
                  type="button"
                  onClick={() => onNavigate("join")}
                  className="font-medium underline underline-offset-4 transition-colors hover:text-white"
                >
                  Request to join.
                </button>
              </p>
              <p className="text-center text-sm leading-relaxed text-[#A5A19D]">
                Want to host a future dinner?
                <br />
                <a
                  href="https://twitter.com/ben_issen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4 transition-colors hover:text-white"
                >
                  Contact Ben directly.
                </a>
              </p>
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
