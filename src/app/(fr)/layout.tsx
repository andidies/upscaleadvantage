import type { Viewport } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";

export const viewport: Viewport = { themeColor: "#13233a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
