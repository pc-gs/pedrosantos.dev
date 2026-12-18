import { CastleMark } from "@/app/2027/castle-mark";
import { profile } from "@/content/profile";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const ink = "#10152d";

export function OgCard({
  eyebrow,
  title,
  subtitle,
  mark,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  mark?: string;
}) {
  const titleSize = title.length > 64 ? 56 : title.length > 28 ? 68 : 84;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        backgroundImage:
          "linear-gradient(165deg, #fff4da, #ffd09e 70%, #ffac88)",
        color: ink,
        padding: "58px 72px 40px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        {mark && <div style={{ display: "flex", fontSize: 22 }}>{mark}</div>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            lineHeight: 1.16,
            fontWeight: 700,
            letterSpacing: -2,
            lineClamp: 3,
            overflow: "hidden",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.3,
              color: "#36344b",
              maxWidth: 970,
              lineClamp: 3,
              overflow: "hidden",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 25 }}>pedrosantos.dev</div>
        </div>
        <CastleMark width={310} />
      </div>
    </div>
  );
}
