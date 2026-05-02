import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AURA Innovative Technologies — a dynamic distributor of semiconductor and nanotechnology equipment serving Indian researchers from Delhi, Bengaluru, and Mumbai.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
