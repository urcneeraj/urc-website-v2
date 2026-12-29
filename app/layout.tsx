import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { hero } from "./lib/catalog";
const inter = localFont({
  src: "./inter.woff2",
  weight: "100 900",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://www.urcrobotics.com"),
  title: {
    default: "URC Robotics | Autonomous Cleaning & Serving Robots",
    template: "%s | URC Robotics",
  },
  description:
    "Explore the URC X40 autonomous floor scrubber and serving robots for commercial facilities. Designed and manufactured in India. Request a site demo.",
  icons: { icon: "/urc-icon.png", apple: "/urc-icon.png" },
  openGraph: { siteName: "URC Robotics", type: "website", images: [hero] },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
