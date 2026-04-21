import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma MCP Prototypes",
  description: "Build app prototypes with AI agents connected to your Design System via Figma MCP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
