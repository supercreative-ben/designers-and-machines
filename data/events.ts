import { savedAvatarUrl } from "./avatars";
import { DECEMBER_2026_RSVPS } from "./december-2026-rsvps";

export type Speaker = {
  name: string;
  /** X (Twitter) handle without the @ */
  handle: string;
  /** Name of the project demonstrated, when supplied by the host. */
  projectName?: string;
  /** Link to the project they demoed */
  projectUrl?: string;
  /** Public work to explore while the exact scheduled demo is unconfirmed. */
  relatedWork?: { name: string; url: string };
  /**
   * Optional manual override for the project card image. When omitted, the
   * project's own Open Graph image is fetched automatically via /api/og.
   */
  projectImage?: string;
};

export type RsvpGuest = {
  name: string;
  handle?: string | null;
  avatar?: string;
};

export type DemoEvent = {
  id: string;
  title: string;
  venue: string;
  /** Only host-confirmed dates/times; older editions may have just a month. */
  date?: string;
  startsAt?: string;
  endsAt?: string;
  timeZone?: string;
  registrationUrl?: string;
  /** False until the host confirms a pending venue booking. */
  venueConfirmed?: boolean;
  /** Upcoming events publish scheduled demos and RSVPs in the People tab. */
  upcoming?: boolean;
  /** Names from a pre-event RSVP snapshot. Check-ins remain in the guest history. */
  rsvps?: readonly RsvpGuest[];
  /** Shown on the event's Lineup card — format, the why of the event, etc.
   * One paragraph per array entry. */
  description?: string[];
  /**
   * Featured photo from the dinner, shown at the bottom of the People card.
   * Drop the file in public/dinners/ and reference it like
   * "/dinners/2026-03.jpg". Omit to hide the photo section.
   */
  featuredImage?: string;
  /**
   * X posts about this dinner, rendered as embedded tweets at the bottom of
   * the month's card. One status URL per entry, e.g.
   * "https://x.com/ben_issen/status/1234567890123456789".
   */
  tweets?: string[];
  speakers: Speaker[];
};

/**
 * Adding a month = one entry here. Adding a speaker = name, X handle, and
 * project URL — the avatar comes from their X profile (unavatar.io) and the
 * project card image from the project page's Open Graph tags, automatically.
 * Ordered oldest to newest; the last entry can be the upcoming month.
 */
export const EVENTS: DemoEvent[] = [
  {
    id: "2026-03",
    title: "March 2026",
    venue: "Hosted at Rox",
    featuredImage: "/dinners/2026-03.jpg",
    tweets: [
      "https://x.com/ben_issen/status/2028944496617242913",
      "https://x.com/ben_issen/status/2034879547766911215",
      "https://x.com/pau_wee_/status/2069242404688015763",
      "https://x.com/micka_design/status/2034853206573162883",
    ],
    speakers: [
      {
        name: "Lele Zhang",
        handle: "CherrilynnZ",
        projectUrl: "https://lelezhang.design/draw",
      },
      {
        name: "Pablo Stanley",
        handle: "pablostanley",
        projectUrl: "https://efecto.app/",
      },
      {
        name: "Micka Touillaud",
        handle: "micka_design",
        projectUrl: "https://www.fluidfunctionalism.com/",
      },
      {
        name: "Sam Gorman",
        handle: "gormankind",
        projectUrl: "https://rivet.design/",
      },
      {
        name: "Eve Bouffard",
        handle: "eve_bouff",
        projectUrl: "https://www.ycombinator.com/",
      },
      {
        name: "Cynthia Chen",
        handle: "yescynfria",
        projectUrl: "https://hellothisis.cc/",
        // hellothisis.cc has no Open Graph image, so we ship a screenshot.
        projectImage: "/projects/hellothisis.png",
      },
    ],
  },
  {
    id: "2026-04",
    title: "April 2026",
    venue: "Hosted at Rox",
    featuredImage: "/dinners/2026-04.jpg",
    tweets: [
      "https://x.com/floguo/status/2050375812810223897",
      "https://x.com/MalayVasa/status/2050281747192143904",
    ],
    speakers: [
      {
        name: "Daniel Farrell",
        handle: "D_R_Farrell",
        projectUrl: "https://onlook.com/",
        // onlook.com has no Open Graph image, so we ship a screenshot.
        projectImage: "/projects/onlook.png",
      },
      {
        name: "Harshit Beniwal",
        handle: "harshitbeni",
        projectUrl: "https://harshitbeni.com/apps",
      },
      {
        name: "Alex Burdin",
        handle: "buburdin",
        projectUrl: "https://handofyou.app/",
      },
    ],
  },
  {
    id: "2026-05",
    title: "May 2026",
    venue: "Hosted at Rox",
    featuredImage: "/dinners/2026-05.jpg",
    tweets: [
      "https://x.com/MalayVasa/status/2054814709623456208",
      "https://x.com/ben_issen/status/2055116438860681702",
      "https://x.com/evilrabbit_/status/2054735827276865885",
      "https://x.com/aibek_design/status/2050297484736602189",
    ],
    // Two more demos that night ("Kyle" — Vizcom, and "Chris" — AI chat
    // prototype) are pending identity confirmation before being listed.
    speakers: [
      {
        name: "ML Howell",
        handle: "marlouiise",
        projectUrl: "https://doodle.mary-louise.com/",
        // No Open Graph image on the page, so we ship a screenshot.
        projectImage: "/projects/doodles.png",
      },
      {
        name: "Omar Abdul-Rahim",
        handle: "omarabdulrahim_",
        projectUrl: "https://avec.ai/",
      },
      {
        name: "Evil Rabbit",
        handle: "evilrabbit_",
        projectUrl: "https://vercel.com/geist",
      },
      {
        // Demoed the Composio logo agent; the case study page beats the raw
        // gallery (logos.composio.dev), which renders empty without JS data.
        name: "Malay Vasa",
        handle: "MalayVasa",
        projectUrl: "https://www.malayvasa.com/work/logo-agent",
        projectImage: "/projects/logo-agent.png",
      },
      {
        name: "Roy Jad",
        handle: "jad2222222",
        projectUrl: "https://humanoid-index.com/",
      },
      {
        name: "Aibek Yegemberdin",
        handle: "aibek_design",
        projectUrl: "https://wonder.design/",
      },
    ],
  },
  {
    id: "2026-06",
    title: "June 2026",
    venue: "Hosted at PostHog",
    featuredImage: "/dinners/2026-06.jpg",
    tweets: [
      "https://x.com/tinathetechie/status/2069299201071346165",
      "https://x.com/DrCapsoul/status/2074531894843387974",
      "https://x.com/falcone_design/status/2069245665667092905",
      "https://x.com/Priyank/status/2069262181141463274",
      "https://x.com/cjmlgrto/status/2069292671529890048",
      "https://x.com/okkshitij/status/2069457325266702342",
    ],
    speakers: [
      {
        name: "Sam Gorman",
        handle: "gormankind",
        projectUrl: "https://rivet.design/",
      },
      {
        name: "Flora Guo",
        handle: "floguo",
        projectUrl: "https://www.floguo.com/",
      },
      {
        // Protodash is Stripe-internal; this links its public write-up.
        name: "Owen Williams",
        handle: "ow",
        projectUrl:
          "https://www.chatprd.ai/how-i-ai/stripe-owen-williams-on-buildling-internal-prototyping-studio",
      },
      {
        name: "Pierre-Louis Soulié",
        handle: "plsoulie",
        projectUrl: "https://nanocorp.so",
      },
      {
        // @evanpun is a different (inactive) account; drcapsoul is his.
        name: "Evan Pun",
        handle: "drcapsoul",
        projectUrl: "https://ghostpanel.design/",
      },
    ],
  },
  {
    id: "2026-08",
    title: "August 2026",
    venue: "San Francisco",
    tweets: [
      "https://x.com/aibek_design/status/2090667436723048489",
      "https://x.com/bugmango/status/2091499667980763230",
    ],
    speakers: [
      {
        // ref.design has no Open Graph image (login wall), so we ship a screenshot.
        name: "Evan Pun",
        handle: "drcapsoul",
        projectUrl: "https://www.ref.design/",
        projectImage: "/projects/ref-design.png",
      },
      {
        name: "Tom Krcha",
        handle: "tomkrcha",
        projectUrl: "https://www.pen.design/",
      },
      {
        // Demoed his hand-tracked gesture instrument. The page has no OG image.
        name: "Matthew Yu",
        handle: "matthewyuart",
        projectUrl: "https://gesturewatcher.vercel.app/",
        projectImage: "/projects/gesture-synth.png",
      },
      {
        name: "Filip Skrzesinski",
        handle: "uptightchill",
        projectUrl: "https://subframe.com/",
      },
      {
        name: "Kshitij Agrawal",
        handle: "okkshitij",
        projectUrl: "https://playground.aiverse.design/",
      },
      {
        // Demoed "Compostable Interfaces" (composable UI); the demo video
        // lives in this X post, so we ship its thumbnail as the card image.
        name: "Jem Gold",
        handle: "sheherenow_",
        projectUrl:
          "https://x.com/sheherenow_/status/2079363989994348943",
        projectImage: "/projects/compostable-interfaces.jpg",
      },
    ],
  },
  {
    id: "2026-09",
    title: "September 2026",
    date: "2026-09-24",
    venue: "Hosted at SPC",
    tweets: ["https://x.com/elenahuxy/status/2103370645484847175"],
    speakers: [
      {
        name: "Micka Touillaud",
        handle: "micka_design",
        projectName: "Human Memory",
        projectUrl: "https://humanmemory.dev/",
      },
      {
        name: "Chloe Yan",
        handle: "_chloeyan",
        projectName: "Binoculars",
        projectUrl: "https://x.com/_chloeyan/status/2044161732348883164",
        projectImage: "/projects/binoculars.jpg",
      },
      {
        name: "Maayan Albert",
        handle: "maayanalbert",
        projectName: "Proto",
        projectUrl: "https://prototypes.fun/",
        projectImage: "/projects/proto.jpg",
      },
      {
        name: "Manan Dua",
        handle: "manandua",
        projectName: "Penguin",
        projectUrl: "https://penguin.music/",
        projectImage: "/projects/penguin.jpg",
      },
      {
        name: "Aleksei Ivanovskii",
        handle: "alex_ivanovskii",
        projectName: "Wabi",
        projectUrl: "https://wabi.ai/",
        projectImage: "/projects/wabi.jpg",
      },
      {
        name: "Aibek Yegemberdin",
        handle: "aibek_design",
        projectName: "Whimsical Wonder",
        projectUrl: "https://x.com/aibek_design/status/2102590641528356905",
        projectImage: "/projects/wonder.jpg",
      },
    ],
  },
  {
    id: "2026-10",
    title: "October 2026",
    // Confirmed in EVENT-RUNBOOK.md; keep registration settings in sync.
    date: "2026-10-29",
    startsAt: "2026-10-29T18:30:00-07:00",
    endsAt: "2026-10-29T21:30:00-07:00",
    timeZone: "America/Los_Angeles",
    registrationUrl: "https://luma.com/u0l7j6iz",
    venue: "Hosted at SPC",
    venueConfirmed: true,
    description: [
      "Seven demos, then dinner. Thursday, October 29, 2026.",
    ],
    tweets: [
      "https://x.com/maneSora_/status/2116065310424158396",
      "https://x.com/gizmofalcon/status/2116073337529172157",
      "https://x.com/kevskgs/status/2116081381222797678",
    ],
    speakers: [
      {
        name: "Soleio",
        handle: "soleio",
        projectName: "Mosaic Studio",
        projectUrl: "https://x.com/agusegui/status/2113349291360325741",
        projectImage: "/projects/mosaic-studio.jpg",
      },
      {
        name: "Stefan",
        handle: "heystefan_",
        projectName: "What if",
        projectUrl: "https://whatif.heystefan.com/",
        projectImage: "/projects/what-if.png",
      },
      {
        name: "Kevin Liu",
        handle: "kevskgs",
        projectName: "Claude of Tanks",
        // The live game currently fails TLS; link to the creator's working source.
        projectUrl: "https://github.com/Kevin-Liu-01/Claude-of-Tanks",
        projectImage: "/projects/claude-of-tanks.png",
      },
      {
        name: "Glauber",
        handle: "glauberxyz",
        projectName: "Enclose",
        projectUrl: "https://enclose.dev/",
        projectImage: "/projects/enclose.png",
      },
      {
        name: "Tareq Ismail",
        handle: "tareqismail",
        projectName: "Alternate Timeline",
        projectUrl: "https://tareqistyping.com/interfaces-that-think/",
        projectImage: "/projects/alternate-timeline.png",
      },
      {
        name: "Sourabh Daroji",
        handle: "gizmofalcon",
        projectName: "Watt",
        projectUrl: "https://watt.sourabhdaroji.com/",
        projectImage: "/projects/watt.png",
      },
      {
        name: "Ben Issen",
        handle: "ben_issen",
        projectName: "Temple",
        projectUrl: "https://www.temple.so/",
        projectImage: "/projects/temple.jpg",
      },
    ],
  },
  {
    id: "2026-11",
    title: "November 2026",
    date: "2026-11-19",
    startsAt: "2026-11-19T18:30:00-08:00",
    endsAt: "2026-11-19T21:30:00-08:00",
    timeZone: "America/Los_Angeles",
    registrationUrl: "https://luma.com/e6i7lj6a",
    venue: "Hosted at SPC",
    venueConfirmed: true,
    description: [
      "Thursday, November 19. Demos, then dinner.",
      "Check-in at 6:30 p.m. Doors close at 7:00 p.m. All times Pacific.",
      "4 demos, 5 min each. No slides.",
    ],
    speakers: [
      {
        name: "Putri Karunia",
        handle: "putrikarunian",
        projectName: "Lunagraph 2.0",
        projectUrl: "https://www.lunagraph.com/",
      },
      {
        name: "Michael Markman",
        handle: "michaelgmarkman",
        projectName: "Billy",
        projectUrl: "https://heybilly.net/",
      },
      {
        name: "Sanjay",
        handle: "Sanjayyb7",
        projectName: "Beethoven",
        projectUrl: "https://www.youtube.com/watch?v=CbJZIyKqG6U",
        projectImage: "/projects/beethoven.jpg",
      },
      {
        name: "Matthew Yu",
        handle: "matthewyuart",
        projectName: "Stanford Simulator",
        projectUrl: "https://stanfordsimulator.com/",
        projectImage: "/projects/stanford-simulator.jpg",
      },
    ],
  },
  {
    id: "2026-12",
    title: "December 2026",
    date: "2026-12-10",
    startsAt: "2026-12-10T18:00:00-05:00",
    endsAt: "2026-12-10T23:00:00-05:00",
    timeZone: "America/New_York",
    registrationUrl: "https://luma.com/double-diamond-dec-2026",
    venue: "Chinatown, New York",
    // Keep until the day-after update replaces the scheduled lineup and
    // RSVPs with actual demos and check-ins.
    upcoming: true,
    description: [
      "Double Diamond x Designers & Machines. Thursday, December 10 in Chinatown, New York.",
      "The exact address is shared with approved guests on Luma.",
    ],
    rsvps: DECEMBER_2026_RSVPS,
    speakers: [
      {
        name: "Chase Goulet",
        handle: "chase_goulet",
        relatedWork: { name: "Design at Rogo", url: "https://design.rogo.com/" },
        projectImage: "/projects/dec-2026-rogo.webp",
      },
      {
        name: "Rayouf Alhumedhi",
        handle: "thisisrayouf",
        relatedWork: { name: "Taste Labs", url: "https://tastelabs.com/" },
        projectImage: "/projects/dec-2026-taste-labs.webp",
      },
      {
        name: "Jordan Singer",
        handle: "jsngr",
        projectName: "Mainframe",
        projectUrl: "https://mainframe.app/",
        projectImage: "/projects/dec-2026-mainframe.webp",
      },
      {
        name: "Joseph Zhang",
        handle: "josephhhhz",
        projectName: "Devin’s new brand",
        projectUrl: "https://devin.ai/brand",
        projectImage: "/projects/dec-2026-devin-brand.webp",
      },
      {
        name: "Jess Yin",
        handle: "itsjessyin",
        relatedWork: { name: "Send Him GTA Missions", url: "https://dangertesting.com/apps/gta-6-missions" },
        projectImage: "/projects/dec-2026-gta-missions.webp",
      },
      {
        name: "Los Touré",
        handle: "downloadlos",
        relatedWork: { name: "Danger Testing", url: "https://dangertesting.com/" },
        projectImage: "/projects/dec-2026-danger-testing.webp",
      },
    ],
  },
  {
    id: "2027-01",
    title: "January 2027",
    date: "2027-01-28",
    startsAt: "2027-01-28T18:30:00-08:00",
    endsAt: "2027-01-28T21:30:00-08:00",
    timeZone: "America/Los_Angeles",
    registrationUrl: "https://luma.com/08lh098x",
    // SPC booking not yet confirmed by Ben; see EVENT-RUNBOOK.md.
    venue: "Hosted at SPC",
    venueConfirmed: false,
    upcoming: true,
    description: [
      "Thursday, January 28. Demos, then dinner.",
      "Check-in at 6:30 p.m. Doors close at 7:00 p.m. All times Pacific.",
    ],
    speakers: [],
  },
];

/** X profile picture, proxied and cached by our own /api/avatar route. */
export function avatarUrl(handle: string) {
  return savedAvatarUrl(handle) ?? `/api/avatar?handle=${encodeURIComponent(handle)}`;
}

/** Project card image: manual override, or the page's own OG image. */
export function projectImageUrl(speaker: Speaker): string | null {
  if (speaker.projectImage) return speaker.projectImage;
  if (speaker.projectUrl)
    return `/api/og?url=${encodeURIComponent(speaker.projectUrl)}`;
  return null;
}
