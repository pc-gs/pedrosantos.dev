import BelmonteFrame from "../2027/belmonte-frame";
import { Colophon } from "../2027/shared";
import { Analytics } from "@/components/site/analytics";
import { umamiWebsiteId } from "@/lib/analytics";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <BelmonteFrame>
      {umamiWebsiteId && <Analytics websiteId={umamiWebsiteId} />}
      {children}
      <Colophon />
    </BelmonteFrame>
  );
}
