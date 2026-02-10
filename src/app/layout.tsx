import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factor | Ready-to-Eat Meals",
  description: "Chef-crafted, ready-to-eat meals delivered to your door.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
