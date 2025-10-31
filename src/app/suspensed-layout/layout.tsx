import { Fallback } from "@/components/fallback";
import * as React from 'react'

export default function SuspensedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <React.Suspense fallback={<Fallback />}>
      ASDFASDFHASDFASDFASDFASDFASDFASDFj
      {children}
    </React.Suspense>
  )
}
