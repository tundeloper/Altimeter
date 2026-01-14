import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Altimeter - Next.js & Tailwind CSS",
  description: "A modern web application built with Next.js and Tailwind CSS featuring custom color variables",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
