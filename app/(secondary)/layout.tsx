import { ViewTransitions } from "next-view-transitions";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getPaletteItems } from "@/lib/palette";

/**
 * Chrome for the public site (header, footer, skip link).
 *
 * Only the public site uses next-view-transitions links and smooth scrolling.
 * Keep both providers here so preview anchors use native navigation.
 */
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <SmoothScroll>
        <div className="flex min-h-screen flex-col">
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader paletteItems={getPaletteItems()} />
          <div className="flex-1">
            <div id="main">{children}</div>
          </div>
          <SiteFooter />
        </div>
      </SmoothScroll>
    </ViewTransitions>
  );
}
