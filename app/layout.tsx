// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Dashboard",
  description: "A Next.js + Tailwind CSS financial dashboard with PDF export",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-900 dark:text-white transition-colors duration-300">
        <div className="flex flex-col min-h-screen">
          {/* Top-level layout (navbar is rendered in page.tsx so that API data can be passed if needed) */}
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
