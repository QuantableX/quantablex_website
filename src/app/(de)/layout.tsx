import type { ReactNode } from "react";
import "../globals.css";
import { RootShell } from "@/components/root-shell";

export default function GermanLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="de">{children}</RootShell>;
}
