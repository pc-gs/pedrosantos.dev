import type { Metadata } from "next";
import { BelmonteNav } from "@/app/2027/shared";
import { Letter } from "@/app/2027/belmonte";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Pedro Santos a letter in Belmonte, Portugal.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <>
      <BelmonteNav active="contact" />
      <main id="content">
        <Letter standalone />
      </main>
    </>
  );
}
