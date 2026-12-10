import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV Studio — Build a CV that feels like you",
  description: "Create, tailor, and export clear CVs in a private browser-based workspace. No account required."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}