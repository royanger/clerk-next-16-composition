'use client'

import * as React from 'react'
import { ClerkProvider as ImportedClerkProvider } from "@clerk/nextjs"
import { Fallback } from './fallback'

export const ClerkProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <React.Suspense fallback={<Fallback />}>
      <ImportedClerkProvider>
        {children}
      </ImportedClerkProvider>
    </React.Suspense>
  )
}
