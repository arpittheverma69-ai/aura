import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore AURA's complete catalog of semiconductor equipment, nanotechnology instruments, wafers, sputter targets, resists, and high purity materials.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
