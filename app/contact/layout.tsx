import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Andhbhakt Checker",
  description:
    "Get in touch with the Andhbhakt Checker team. We may or may not respond.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}