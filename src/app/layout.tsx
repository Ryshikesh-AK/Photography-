import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EPHEMERAL STUDIO | Cinematic Narratives",
  description: "Capturing the silent dialogues between architecture, human form, and landscapes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
      </body>
    </html>
  );
}
