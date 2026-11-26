import RootLayout from "./layout";
import NotFound from "./not-found";
import { notFoundMetadata } from "@/lib/site-metadata";

export const metadata = notFoundMetadata;

export default function GlobalNotFound() {
  return <RootLayout><NotFound /></RootLayout>;
}
