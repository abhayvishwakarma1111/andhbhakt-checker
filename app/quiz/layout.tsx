import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Are You Andhbhakt? | Andhbhakt Checker",
  description:
    "Take the Andhbhakt Checker quiz and discover your political devotion level.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}