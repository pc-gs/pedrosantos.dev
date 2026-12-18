import { ImageResponse } from "next/og";
import { OG_CONTENT_TYPE, OG_SIZE, OgCard } from "@/lib/og";

export const alt = "Pedro Santos — software engineer in Belmonte, Portugal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Belmonte, Portugal"
        title="Hi, I’m Pedro."
        subtitle="I’m a software engineer. I build apps and write about what I learn."
      />
    ),
    OG_SIZE,
  );
}