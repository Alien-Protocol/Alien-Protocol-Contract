import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alien Protocol",
  description: "Put tokenized real-world assets to work with Alien Protocol. Deposit collateral, borrow USDC, and supply liquidity on Stellar and Soroban.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Alien Protocol",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        {children}
        <Toaster
          theme="dark"
          position="bottom-center"
          mobileOffset={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
          offset={{ bottom: "1.5rem", right: "1rem" }}
        />
      </body>
    </html>
  );
}
