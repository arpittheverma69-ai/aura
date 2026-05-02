import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "AURA's global OEM partnerships — authorized representatives of world-leading scientific equipment manufacturers.",
};

export default function PartnersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
