import type { ReactNode } from "react";
import "../globals.css";
import { RootShell } from "@/components/root-shell";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
