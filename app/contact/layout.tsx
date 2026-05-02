import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AURA Innovative Technologies for product quotes, technical consultation, and after-sales support. Offices in New Delhi, Bengaluru, and Mumbai.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
