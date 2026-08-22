import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works | Andhbhakt Checker",
  description:
    "Understand how the Andhbhakt Checker calculates your political devotion using advanced (and questionable) logic.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}