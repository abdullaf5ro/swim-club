import type { Metadata, Viewport } from "next";
import { Alexandria, Barlow_Condensed, Readex_Pro } from "next/font/google";
import "./globals.css";

// Design system fonts (tokens.json → type.fonts)
const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
});
const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic", "latin"],
});
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Mawja Swim Club",
  description: "نادي موجة للسباحة · Mawja Swim Club",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" className={`${alexandria.variable} ${readex.variable} ${barlow.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
