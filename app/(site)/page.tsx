import { Belmonte } from "../2027/belmonte";
import {
  siteImage,
  pageMetadata,
  siteDescription,
  siteTitle,
} from "@/lib/metadata";

export const metadata = pageMetadata({
  image: siteImage,
  path: "/",
  title: siteTitle,
  description: siteDescription,
});

export default Belmonte;
