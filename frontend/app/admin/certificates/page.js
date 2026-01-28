'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'
import { certificateAPI, authAPI } from '@/lib/api'
import {
    Award, LayoutDashboard, FilePlus, List, LogOut,
    Download, Trash2, CheckCircle, XCircle, Search, ExternalLink
} from 'lucide-react'

export default function CertificatesPage() {
    const router = useRouter()
    const [admin, setAdmin] = useState(null)
    const [certificates, setCertificates] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const [adminData, certsData] = await Promise.all([
                authAPI.getMe(),
                certificateAPI.list()
            ])
            setAdmin(adminData)
            setCertificates(certsData)
        } catch (error) {
            console.error('Failed to load data:', error)
            if (error.response?.status === 401) {
                router.push('/admin/login')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleRevoke = async (certId) => {
        if (!confirm('Are you sure you want to revoke this certificate?')) return

        try {
            await certificateAPI.revoke(certId)
            toast.success('Certificate revoked successfully')
            loadData()
        } catch (error) {
            toast.error('Failed to revoke certificate')
        }
    }

    const handleDownload = (certId) => {
        const url = certificateAPI.getDownloadUrl(certId)
        window.open(url, '_blank')
    }

    const handleLogout = () => {
        Cookies.remove('token')
        toast.success('Logged out successfully')
        router.push('/admin/login')
    }

    const filteredCerts = certificates.filter(cert =>
        cert.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.certificate_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.project_title.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="spinner"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-navy-900 text-white fixed h-full">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                            <Award className="w-6 h-6 text-navy-900" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg">NSP Creative</h1>
                            <p className="text-xs text-gray-400">Certificate System</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <Link href="/admin/dashboard" className="sidebar-link">
                            <LayoutDashboard className="w-5 h-5" />
                            Dashboard
                        </Link>
                        <Link href="/admin/generate" className="sidebar-link">
                            <FilePlus className="w-5 h-5" />
                            Generate Certificate
                        </Link>
                        <Link href="/admin/certificates" className="sidebar-link active">
                            <List className="w-5 h-5" />
                            All Certificates
                        </Link>
                    </nav>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                            <span className="text-gold-500 font-semibold">
                                {admin?.name?.charAt(0) || 'A'}
                            </span>
                        </div>
                        <div>
                            <p className="font-medium text-sm">{admin?.name}</p>
                            <p className="text-xs text-gray-400">{admin?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors w-full"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-navy-900">All Certificates</h1>
                        <p className="text-gray-500">{certificates.length} certificates issued</p>
                    </div>
                    <Link href="/admin/generate" className="btn-primary flex items-center gap-2">
                        <FilePlus className="w-5 h-5" />
                        Generate New
                    </Link>
                </div>

                {/* Search */}
                <div className="card p-4 mb-6">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, ID, or project..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field pl-12"
                        />
                    </div>
                </div>

                {/* Certificates Table */}
                <div className="card overflow-hidden">
                    {filteredCerts.length === 0 ? (
                        <div className="text-center py-16">
                            <Award className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg">No certificates found</p>
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="text-gold-600 hover:text-gold-700 mt-2"
                                >
                                    Clear search
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="table-header">Certificate ID</th>
                                        <th className="table-header">Student Name</th>
                                        <th className="table-header">Project</th>
                                        <th className="table-header">Category</th>
                                        <th className="table-header">Issue Date</th>
                                        <th className="table-header">Status</th>
                                        <th className="table-header text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredCerts.map((cert) => (
                                        <tr key={cert.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="table-cell">
                                                <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                                                    {cert.certificate_id}
                                                </span>
                                            </td>
                                            <td className="table-cell font-medium text-navy-900">{cert.student_name}</td>
                                            <td className="table-cell">
                                                <span className="max-w-xs truncate block" title={cert.project_title}>
                                                    {cert.project_title.length > 30
                                                        ? cert.project_title.substring(0, 30) + '...'
                                                        : cert.project_title}
                                                </span>
                                            </td>
                                            <td className="table-cell">
                                                <span className="px-3 py-1 bg-navy-100 text-navy-700 rounded-lg text-xs font-medium">
                                                    {cert.category}
                                                </span>
                                            </td>
                                            <td className="table-cell text-gray-500">{cert.issue_date}</td>
                                            <td className="table-cell">
                                                {cert.is_valid ? (
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                                        <CheckCircle className="w-3 h-3" />
                                                        Valid
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                                                        <XCircle className="w-3 h-3" />
                                                        Revoked
                                                    </span>
                                                )}
                                            </td>
                                            <td className="table-cell">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleDownload(cert.certificate_id)}
                                                        className="p-2 hover:bg-gold-100 rounded-lg text-gold-600 transition-colors"
                                                        title="Download PDF"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                    <Link
                                                        href={`/verify/${cert.certificate_id}`}
                                                        target="_blank"
                                                        className="p-2 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors"
                                                        title="View Verification Page"
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                    </Link>
                                                    {cert.is_valid && (
                                                        <button
                                                            onClick={() => handleRevoke(cert.certificate_id)}
                                                            className="p-2 hover:bg-red-100 rounded-lg text-red-600 transition-colors"
                                                            title="Revoke Certificate"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
