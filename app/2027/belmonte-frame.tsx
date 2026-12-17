import { Jersey_10 } from "next/font/google";
import "./shared.css";
import "./belmonte.css";

const pixel = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--pixel",
});

export default function BelmonteFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top" className={`folio belmonte ${pixel.variable}`}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      {children}
    </div>
  );
}
