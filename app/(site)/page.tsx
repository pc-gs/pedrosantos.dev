import type { Metadata } from "next";
import { Belmonte } from "../2027/belmonte";

const title = "Pedro Santos — Software engineer in Belmonte, Portugal";
const description =
  "I build apps from Belmonte, Portugal, and write about what I learn along the way.";
const images = ["/2027/belmonte.webp"];
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images },
  twitter: { card: "summary_large_image", title, description, images },
};
export default Belmonte;
