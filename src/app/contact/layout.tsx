import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Schedule a Scoping Session",
  description: "Connect with TheMakers studio to discuss your website design, mobile app, or AI workflow project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
