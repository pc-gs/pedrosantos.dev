import type { Metadata } from "next";
import BelmonteFrame from "./2027/belmonte-frame";
import { BelmonteNav } from "./2027/shared";
import { Signpost } from "./2027/signpost";
import "./lost.css";

export const metadata: Metadata = {
  title: "404 · Lost in Belmonte",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <BelmonteFrame>
      <BelmonteNav active="not-found" />
      <main id="content" className="lost">
        <div className="lost-copy">
          <h1>
            404<span className="sr-only"> — Page not found</span>
          </h1>
          <p>
            One road leads home to Belmonte.{" "}
            <span>The melro has other plans.</span>
          </p>
        </div>
        <Signpost />
      </main>
    </BelmonteFrame>
  );
}
