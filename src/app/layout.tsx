import type { Metadata } from "next";
import RootLayoutContent from "@/components/RootLayoutContent";
import "./globals.css";

export const metadata: Metadata = {
  title: "LLM Chat",
  description: "A modern ChatGPT-like LLM application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RootLayoutContent>{children}</RootLayoutContent>
      </body>
    </html>
  );
}
