import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GoTRUST x MasterCard | Strategic Partnership 2026",
  description: "Digital Infrastructure Layer for Seamless Payments in Vietnam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased font-sans bg-[#05070a] text-white`}>
        {children}
      </body>
    </html>
  );
}
