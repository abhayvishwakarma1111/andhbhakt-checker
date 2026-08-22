import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Result | Andhbhakt Checker",
  description:
    "See your Andhbhakt score and find out your political personality.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>; // ✅ IMPORTANT
}