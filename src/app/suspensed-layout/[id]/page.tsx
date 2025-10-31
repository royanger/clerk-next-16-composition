'use client'

import { use } from 'react'

export default function SuspensedLayout({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = use(params)

    return (
        <div>
            <p>{slug}</p>
        </div>
    )
}
