import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus AI Enablement Console",
  description: "From department need to governed, measurable pilot.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
