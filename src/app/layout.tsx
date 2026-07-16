import type { Metadata } from "next";
import { Cormorant_Garamond, Crimson_Pro } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/utils";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-cormorant",
});

const crimson = Crimson_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-crimson",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "GrowReads — Read. Grow. Win.",
    template: "%s — GrowReads",
  },
  description:
    "Bite-sized self-improvement reads on productivity, mindset, habits and more.",
  openGraph: {
    title: "GrowReads — Read. Grow. Win.",
    description:
      "Bite-sized self-improvement reads on productivity, mindset, habits and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${crimson.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
