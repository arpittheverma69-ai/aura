import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Explore AURA's solutions by industry — MEMS, Bio MEMS, Nanotechnology, Flexible Electronics, Semiconductor R&D, and Production.",
};

export default function ApplicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
