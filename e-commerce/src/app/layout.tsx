'use client'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from './_components/Navbar/Navbar';
import Footer from "./_components/Footer/Footer";
import {Toaster} from "@/components/ui/sonner"
import { SessionProvider } from "next-auth/react";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <title>FreshCart</title>
        <meta name="description" content="FreshCart e-commerce" />
      </head>
      <body className="min-h-full flex flex-col">

      <SessionProvider>
        <Navbar />
        {children}
      </SessionProvider>

 
 
        <Toaster/>
 
        <Footer />
      </body>
    </html>
  );
}
