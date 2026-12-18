import { siteImage, pageMetadata } from "@/lib/metadata";
import { BelmonteNav } from "@/app/2027/shared";
import { Letter } from "@/app/2027/belmonte";

export const metadata = pageMetadata({
  image: siteImage,
  path: "/contact",
  title: "Contact",
  description: "Send Pedro Santos a letter in Belmonte, Portugal.",
});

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
