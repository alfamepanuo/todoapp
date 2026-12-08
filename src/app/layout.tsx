import type { Metadata, Viewport } from "next";
import { Toaster } from "@/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo app",
  description: "Keep track of your tasks and share them.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto w-full max-w-[40rem] px-4 py-8">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
