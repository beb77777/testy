import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sports Today",
  description: "Today's sports schedule — games, times, channels, and players",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-zinc-950">
      <body className={`${geist.className} bg-zinc-950 text-white min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
