import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Andhbhakt Symptoms | Andhbhakt Checker",
  description:
    "Explore the classic symptoms of an Andhbhakt. Purely scientific, totally unbiased (probably).",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}