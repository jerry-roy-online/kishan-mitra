import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopHeader from "@/components/TopHeader";
import MainHeader from "@/components/MainHeader";
import DesktopFooter from "@/components/DesktopFooter";
import MobileFooter from "@/components/MobileFooter";
import { CartProvider } from "@/contexts/CartContext";
import { LocationProvider } from "@/contexts/LocationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "KrishiSeva - Agricultural Services Platform",
  description: "Comprehensive agricultural services platform for farmers, traders, and agricultural professionals",
  other: {
    "format-detection": "telephone=no,email=no,address=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <CartProvider>
          <LocationProvider>
            <div suppressHydrationWarning={true}>
              <TopHeader />
              <MainHeader />
              <main className="min-h-screen" suppressHydrationWarning={true}>
                {children}
              </main>
              <DesktopFooter />
              <MobileFooter />
            </div>
          </LocationProvider>
        </CartProvider>
      </body>
    </html>
  );
}
