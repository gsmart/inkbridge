import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InkBridge",
  description: "Handwriting input, captured cleanly and bridged into digital text.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
