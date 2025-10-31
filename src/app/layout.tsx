import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import * as React from 'react'
import { Fallback } from "@/components/fallback";
import { ClerkProvider } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col items-center`}
        >
          <header className="container border-2 border-red-500 flex flex-row p-2">
            <div className="grow">
              Page Title
            </div>
            <React.Suspense fallback={<Fallback />}>
              <SignedIn>
                <UserButton />
              </SignedIn>
              <SignedOut>
                <SignInButton mode="modal" />
              </SignedOut>
            </React.Suspense>
          </header>
          {children}
        </body>
      </ClerkProvider>
    </html>
  );
}
