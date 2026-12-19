import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  // Makes the share image URLs absolute, which social sites require.
  metadataBase: new URL("https://max-impact.github.io"),
  title: "Max your impact",
  description:
    "Find out if your employer matches donations, matches volunteer hours, or gives you paid time off to volunteer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col antialiased">
        <NavBar />
        {children}
      </body>
    </html>
  );
}
