import BelmonteFrame from "../2027/belmonte-frame";
import { Colophon } from "../2027/shared";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <BelmonteFrame>
      {children}
      <Colophon edition="belmonte" />
    </BelmonteFrame>
  );
}
