import type { Metadata } from "next";
import { Archive } from "@/app/2027/archive";
export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/work" },
};
export default function Page() {
  return <Archive kind="projects" />;
}
