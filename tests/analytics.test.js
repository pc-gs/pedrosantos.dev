import { afterEach, expect, test } from "bun:test";
import {
  campaignUrl,
  canTrack,
  githubRepo,
  referrerOrigin,
  track,
  trackerReady,
  viewPage,
} from "../lib/analytics";

afterEach(() => {
  delete globalThis.window;
  delete globalThis.document;
  delete globalThis.location;
  delete navigator.doNotTrack;
  delete navigator.globalPrivacyControl;
});

test("local, preview and opted-out visitors do not load Umami", () => {
  globalThis.location = { hostname: "localhost" };
  expect(canTrack()).toBe(false);
  location.hostname = "preview.pedrosantos.dev";
  expect(canTrack()).toBe(false);
  location.hostname = "pedrosantos.dev";
  expect(canTrack()).toBe(true);
  navigator.doNotTrack = "1";
  expect(canTrack()).toBe(false);
  navigator.doNotTrack = "0";
  navigator.globalPrivacyControl = true;
  expect(canTrack()).toBe(false);
});

test("campaign labels survive but searches, emails and referrer paths do not", () => {
  const search = "?q=personal&utm_source=linkedin&utm_medium=social&utm_campaign=me%40example.org";
  expect(campaignUrl("/writing", search)).toBe(
    "/writing?utm_source=linkedin&utm_medium=social",
  );
  expect(referrerOrigin("https://example.org/a?private=1")).toBe("https://example.org");
  expect(referrerOrigin("")).toBe("");
});

test("GitHub repository clicks exclude the profile and unrelated hosts", () => {
  expect(githubRepo(new URL("https://github.com/pc-gs/MIRA/blob/HEAD/app.ts"))).toBe("mira");
  expect(githubRepo(new URL("https://github.com/pc-gs"))).toBeUndefined();
  expect(githubRepo(new URL("https://github.com/other/MIRA"))).toBeUndefined();
  expect(githubRepo(new URL("https://example.org/pc-gs/MIRA"))).toBeUndefined();
});

test("late script, single page views, correct event context and blocked requests", () => {
  globalThis.window = {};
  globalThis.location = { search: "?q=private" };
  globalThis.document = { title: "Contact", referrer: "https://example.org/path" };
  const hits = [];
  viewPage("/contact");
  track({ name: "letter_open" });
  document.title = "Mira";
  viewPage("/work/mira");
  viewPage("/work/mira");
  window.umami = {
    async track(prepare) {
      hits.push(prepare({ website: "test", url: "/?q=private", referrer: "?token=private" }));
    },
  };
  trackerReady();
  trackerReady();
  track({ name: "mira_demo_used" });
  expect(hits.map(({ url, name }) => [url, name])).toEqual([
    ["/contact", undefined],
    ["/contact", "letter_open"],
    ["/work/mira", undefined],
    ["/work/mira", "project_view"],
    ["/work/mira", "mira_demo_used"],
  ]);
  expect(hits[1].data).toBeUndefined();
  expect(hits[3].data).toEqual({ project: "mira" });
  expect(hits[3].referrer).toBe("/contact");
  expect(JSON.stringify(hits)).not.toContain("private");
  window.umami.track = () => { throw new Error("blocked"); };
  expect(() => track({ name: "letter_sent" })).not.toThrow();
});
