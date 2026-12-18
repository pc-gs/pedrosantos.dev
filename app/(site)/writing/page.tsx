import { siteImage, pageMetadata } from "@/lib/metadata";
import { Archive } from "@/app/2027/archive";
export const metadata = pageMetadata({
  image: siteImage,
  path: "/writing",
  title: "Writing",
  description:
    "Essays and short notes on building apps, learning Tauri and making software in Belmonte.",
});

export default function Page() {
  return <Archive kind="writing" />;
}
