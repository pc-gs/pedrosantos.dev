export const umamiWebsiteId =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim()
    : undefined;

// Only public content identifiers belong here. Never pass form values to analytics.
type Action =
  | { name: "project_view"; data: { project: string } }
  | { name: "github_repo_click"; data: { repo: string } }
  | { name: "article_end"; data: { kind: string; slug: string } }
  | { name: "mira_demo_used" | "letter_open" | "letter_sent" };

type Page = { url: string; referrer: string; title: string };
type Hit = Page & Partial<Action>;
type Payload = Record<string, unknown>;

declare global {
  interface Window {
    umami?: {
      track: (prepare: (defaults: Payload) => Payload) => Promise<void>;
    };
  }
}

export function canTrack() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
  return (
    ["pedrosantos.dev", "www.pedrosantos.dev"].includes(location.hostname) &&
    browser.doNotTrack !== "1" &&
    !browser.globalPrivacyControl
  );
}

// Archive searches use ?q= on each keystroke. Keep only simple campaign labels.
export function campaignUrl(path: string, search: string) {
  const params = new URLSearchParams(search);
  const campaign = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params.get(key);
    if (value && /^[a-z0-9._-]{1,64}$/i.test(value)) campaign.set(key, value);
  }
  return campaign.size ? path + "?" + campaign.toString() : path;
}

export function referrerOrigin(referrer: string) {
  try {
    const url = new URL(referrer);
    return /^https?:$/.test(url.protocol) ? url.origin : "";
  } catch {
    return "";
  }
}

export function githubRepo(link: Pick<URL, "hostname" | "pathname">) {
  if (link.hostname !== "github.com") return;
  return link.pathname.match(/^\/pc-gs\/([\w.-]+)(?:\/|$)/i)?.[1].toLowerCase();
}

let page: Page | undefined;
// The letter on /contact can open before the deferred script arrives.
const pending: Hit[] = [];

function send(hit: Hit) {
  if (!window.umami) {
    if (pending.length < 20) pending.push(hit);
    return;
  }
  // A blocked tracker must never interfere with a letter, drawing or link.
  try {
    void window.umami
      .track((defaults) => ({ ...defaults, ...hit }))
      .catch(() => {});
  } catch {
    // Privacy extensions can replace the tracker with a stub.
  }
}

export function trackerReady() {
  if (window.umami) pending.splice(0).forEach(send);
}

export function track(action: Action) {
  if (page) send({ ...page, ...action });
}

export function viewPage(path: string) {
  const previous = page?.url.split("?")[0];
  if (previous === path) return;
  page = {
    url: campaignUrl(path, location.search),
    referrer: previous ?? referrerOrigin(document.referrer),
    title: document.title,
  };
  send(page);
  const project = path.match(/^\/work\/([^/]+)$/)?.[1];
  if (project) track({ name: "project_view", data: { project } });
}
