import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Naomi Herbst",
  description:
    "Get in touch with Naomi Herbst for social media management, content strategy, and brand collaboration inquiries.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
