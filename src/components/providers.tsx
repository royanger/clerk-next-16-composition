'use client'

import { ClerkProvider as ImportedClerkProvider } from "@clerk/nextjs"

export const ClerkProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <ImportedClerkProvider>
      {children}
    </ImportedClerkProvider>
  )
}
