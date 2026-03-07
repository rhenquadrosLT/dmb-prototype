import type { Metadata } from "next";
import { Questrial } from "next/font/google";

import "./globals.css";

import { Providers } from "@/components/providers";

const questrial = Questrial({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "400"
});

export const metadata: Metadata = {
  title: "MenuOS Admin",
  description: "Frontend-only enterprise menu board management prototype"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={questrial.variable}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
