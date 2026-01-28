'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

export default function Home() {
    const router = useRouter()

    useEffect(() => {
        const token = Cookies.get('token')
        if (token) {
            router.push('/admin/dashboard')
        } else {
            router.push('/admin/login')
        }
    }, [router])

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-950">
            <div className="text-center">
                <div className="spinner mx-auto mb-4"></div>
                <p className="text-white/70">Redirecting...</p>
            </div>
        </div>
    )
}
