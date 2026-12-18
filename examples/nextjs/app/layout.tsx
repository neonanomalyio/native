import type { Metadata } from "next";
import type { ReactNode } from "react";
// The whole design system: one stylesheet. No provider, no theme object, no client code.
import "@neonanomaly/native/native.css";

export const metadata: Metadata = { title: "Projects" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
