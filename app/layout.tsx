import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remote Legal Solutions LLC | Freelance Paralegal",
  description: "Medical record & billing chronologies, and document review for attorneys.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
