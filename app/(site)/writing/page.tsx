import type { Metadata } from "next";
import { Archive } from "@/app/2027/archive";
export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/writing" },
};
export default function Page() {
  return <Archive kind="writing" />;
}
