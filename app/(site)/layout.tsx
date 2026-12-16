import { Jersey_10 } from "next/font/google";
import { Colophon } from "../2027/shared";
import "../2027/shared.css";
import "../2027/belmonte.css";

const pixel = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--pixel",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className={`folio belmonte ${pixel.variable}`}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      {children}
      <Colophon edition="belmonte" />
    </div>
  );
}
