import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "@/app/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Yi Chang (Eric) Teh – Full Stack Engineer";
const description =
  "Full stack engineer building fintech SaaS and enterprise web platforms with React, Next.js, TypeScript and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yichangteh.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Yi Chang (Eric) Teh",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // next-themes sets the theme class on <html> before hydration
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
