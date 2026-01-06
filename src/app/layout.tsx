import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Feature Flag Dashboard",
  description: "Manage feature flags with rollout controls and targeting rules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased min-h-screen bg-background text-foreground`}>
        <div className="fixed inset-0 z-0 bg-grid pointer-events-none opacity-50" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
