'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { verifyAPI } from '@/lib/api'
import {
    Award, CheckCircle, XCircle, AlertCircle,
    Calendar, Briefcase, Tag, User, ArrowLeft
} from 'lucide-react'

function VerifyContent() {
    const searchParams = useSearchParams()
    const certificateId = searchParams.get('id')

    const [certificate, setCertificate] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (certificateId) {
            verifyCertificate()
        } else {
            setLoading(false)
            setError('No certificate ID provided')
        }
    }, [certificateId])

    const verifyCertificate = async () => {
        try {
            const data = await verifyAPI.verify(certificateId)
            setCertificate(data)
        } catch (error) {
            if (error.response?.status === 404) {
                setError('Certificate not found')
            } else {
                setError('Failed to verify certificate')
            }
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-950">
                <div className="text-center">
                    <div className="spinner mx-auto mb-4"></div>
                    <p className="text-white/70">Verifying certificate...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-950 p-4">
                <div className="max-w-md w-full">
                    <div className="card p-8 text-center">
                        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                            <AlertCircle className="w-10 h-10 text-red-500" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Verification Failed</h1>
                        <p className="text-gray-500 mb-6">
                            {error === 'Certificate not found'
                                ? <>The certificate ID <span className="font-mono font-medium">{certificateId}</span> does not exist in our records.</>
                                : error}
                        </p>
                        <div className="p-4 bg-red-50 rounded-xl border border-red-100 mb-6">
                            <div className="flex items-center justify-center gap-2 text-red-700 font-semibold">
                                <XCircle className="w-5 h-5" />
                                INVALID OR MISSING
                            </div>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-medium"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Go to Home
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-4 py-12">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-2xl mx-auto relative">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 shadow-2xl mb-4">
                        <Award className="w-8 h-8 text-navy-900" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Certificate Verification</h1>
                    <p className="text-gray-400">NSP Creative Hub</p>
                </div>

                {/* Main Card */}
                <div className="card overflow-hidden">
                    {/* Status Banner */}
                    {certificate.is_valid ? (
                        <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
                            <div className="flex items-center justify-center gap-3 text-white">
                                <CheckCircle className="w-8 h-8" />
                                <div>
                                    <p className="font-bold text-xl">✓ VERIFIED</p>
                                    <p className="text-green-100 text-sm">This certificate is authentic and valid</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
                            <div className="flex items-center justify-center gap-3 text-white">
                                <XCircle className="w-8 h-8" />
                                <div>
                                    <p className="font-bold text-xl">✗ REVOKED</p>
                                    <p className="text-red-100 text-sm">This certificate has been revoked</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Certificate Details */}
                    <div className="p-8">
                        {/* Certificate ID */}
                        <div className="text-center mb-8">
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Certificate ID</p>
                            <p className="font-mono text-2xl font-bold text-navy-900 bg-gray-100 inline-block px-4 py-2 rounded-lg">
                                {certificate.certificate_id}
                            </p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center flex-shrink-0">
                                    <User className="w-5 h-5 text-navy-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Student Name</p>
                                    <p className="font-semibold text-lg text-navy-900">{certificate.student_name}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center flex-shrink-0">
                                    <Tag className="w-5 h-5 text-gold-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Category</p>
                                    <p className="font-semibold text-lg text-navy-900">{certificate.category}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl md:col-span-2">
                                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                                    <Briefcase className="w-5 h-5 text-purple-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Project Title</p>
                                    <p className="font-semibold text-lg text-navy-900">{certificate.project_title}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <Calendar className="w-5 h-5 text-blue-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Duration</p>
                                    <p className="font-medium text-navy-900">{certificate.duration}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                                    <Calendar className="w-5 h-5 text-green-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Issue Date</p>
                                    <p className="font-medium text-navy-900">{certificate.issue_date}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-100 bg-gray-50 px-8 py-4">
                        <p className="text-center text-xs text-gray-500">
                            This is a Training & Project Completion Certificate issued by{' '}
                            <span className="font-medium text-navy-700">NSP Creative Hub</span>
                        </p>
                    </div>
                </div>

                {/* Back Link */}
                <div className="text-center mt-8">
                    <p className="text-gray-400 text-sm">
                        Verified by NSP Creative Hub Certificate System
                    </p>
                </div>
            </div>
        </div>
    )
}

export default function VerifyPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="spinner"></div></div>}>
            <VerifyContent />
        </Suspense>
    )
}
