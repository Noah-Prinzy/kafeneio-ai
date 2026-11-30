import type { Metadata, Viewport } from "next";
import { Azeret_Mono, Schibsted_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Body and UI. latin-ext carries the Luganda eng (ŋ, Ŋ).
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Price and weight columns.
const azeret = Azeret_Mono({
  variable: "--font-azeret",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

// Headings and large figures. Self-hosted with its full Greek and Latin character set.
const didot = localFont({
  src: "../fonts/GFSDidot-Regular.ttf",
  variable: "--font-didot",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Kafeneio Ai", template: "%s | Kafeneio Ai" },
  description: "Coffee intake, segregated lots and EUDR evidence packs for Ugandan exporters and cooperatives.",
  applicationName: "Kafeneio Ai",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#110C0A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} ${azeret.variable} ${didot.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
