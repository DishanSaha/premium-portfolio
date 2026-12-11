import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist } from "next/font/google";
import { siteContent } from "@/data/content";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const { title, description } = siteContent.seo;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: title,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, spaceGrotesk.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-dvh bg-canvas font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
