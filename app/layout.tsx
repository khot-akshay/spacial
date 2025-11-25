import type { Metadata } from "next";
import "./globals.css";
import { Playfair_Display, Nunito, Dancing_Script } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading"
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body"
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-letter"
});

export const metadata: Metadata = {
  title: "Akshay & Asawari | Anniversary",
  description:
    "A romantic anniversary micro-site celebrating Akshay and Asawari."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${nunito.variable} ${dancing.variable} bg-romantic-gradient min-h-screen text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

