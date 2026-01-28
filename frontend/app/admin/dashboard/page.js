'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'
import { certificateAPI, authAPI } from '@/lib/api'
import {
    Award, LayoutDashboard, FilePlus, List, LogOut,
    TrendingUp, Calendar, FileCheck, Users
} from 'lucide-react'

export default function DashboardPage() {
    const router = useRouter()
    const [admin, setAdmin] = useState(null)
    const [stats, setStats] = useState(null)
    const [recentCerts, setRecentCerts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const [adminData, statsData, certsData] = await Promise.all([
                authAPI.getMe(),
                certificateAPI.getStats(),
                certificateAPI.list(0, 5)
            ])
            setAdmin(adminData)
            setStats(statsData)
            setRecentCerts(certsData)
        } catch (error) {
            console.error('Failed to load data:', error)
            if (error.response?.status === 401) {
                router.push('/admin/login')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        Cookies.remove('token')
        toast.success('Logged out successfully')
        router.push('/admin/login')
    }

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
                        <Link href="/admin/dashboard" className="sidebar-link active">
                            <LayoutDashboard className="w-5 h-5" />
                            Dashboard
                        </Link>
                        <Link href="/admin/generate" className="sidebar-link">
                            <FilePlus className="w-5 h-5" />
                            Generate Certificate
                        </Link>
                        <Link href="/admin/certificates" className="sidebar-link">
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
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-navy-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {admin?.name}</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="card p-6 stats-card bg-gradient-to-br from-navy-900 to-navy-800">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-300 text-sm mb-1">Total Certificates</p>
                                <p className="text-4xl font-bold text-white">{stats?.total_certificates || 0}</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-gold-500/20 flex items-center justify-center">
                                <FileCheck className="w-7 h-7 text-gold-500" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-6 stats-card bg-gradient-to-br from-green-600 to-green-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 text-sm mb-1">Today</p>
                                <p className="text-4xl font-bold text-white">{stats?.certificates_today || 0}</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                                <Calendar className="w-7 h-7 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-6 stats-card bg-gradient-to-br from-purple-600 to-purple-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-purple-100 text-sm mb-1">This Month</p>
                                <p className="text-4xl font-bold text-white">{stats?.certificates_this_month || 0}</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                                <TrendingUp className="w-7 h-7 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-6 stats-card bg-gradient-to-br from-gold-500 to-gold-600">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-navy-900/70 text-sm mb-1">Categories</p>
                                <p className="text-4xl font-bold text-navy-900">
                                    {Object.keys(stats?.categories_breakdown || {}).length}
                                </p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-navy-900/20 flex items-center justify-center">
                                <Users className="w-7 h-7 text-navy-900" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <Link href="/admin/generate" className="card card-hover p-6 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                            <FilePlus className="w-8 h-8 text-navy-900" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-navy-900">Generate Certificate</h3>
                            <p className="text-gray-500">Create a new certificate for a student</p>
                        </div>
                    </Link>

                    <Link href="/admin/certificates" className="card card-hover p-6 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
                            <List className="w-8 h-8 text-gold-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-navy-900">View All Certificates</h3>
                            <p className="text-gray-500">Manage and download certificates</p>
                        </div>
                    </Link>
                </div>

                {/* Category Breakdown */}
                {stats?.categories_breakdown && Object.keys(stats.categories_breakdown).length > 0 && (
                    <div className="card p-6 mb-8">
                        <h2 className="text-xl font-bold text-navy-900 mb-4">Category Breakdown</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {Object.entries(stats.categories_breakdown).map(([category, count]) => (
                                <div key={category} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                    <span className="font-medium text-gray-700">{category}</span>
                                    <span className="px-3 py-1 bg-gold-500/20 text-gold-700 rounded-full font-semibold">
                                        {count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Recent Certificates */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-navy-900">Recent Certificates</h2>
                        <Link href="/admin/certificates" className="text-gold-600 hover:text-gold-700 font-medium text-sm">
                            View All →
                        </Link>
                    </div>

                    {recentCerts.length === 0 ? (
                        <div className="text-center py-12">
                            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No certificates generated yet</p>
                            <Link href="/admin/generate" className="btn-primary mt-4 inline-block">
                                Generate First Certificate
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="table-header">Certificate ID</th>
                                        <th className="table-header">Student Name</th>
                                        <th className="table-header">Category</th>
                                        <th className="table-header">Issue Date</th>
                                        <th className="table-header">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {recentCerts.map((cert) => (
                                        <tr key={cert.id} className="hover:bg-gray-50">
                                            <td className="table-cell font-mono text-sm">{cert.certificate_id}</td>
                                            <td className="table-cell font-medium">{cert.student_name}</td>
                                            <td className="table-cell">
                                                <span className="px-2 py-1 bg-navy-100 text-navy-700 rounded-lg text-xs font-medium">
                                                    {cert.category}
                                                </span>
                                            </td>
                                            <td className="table-cell text-gray-500">{cert.issue_date}</td>
                                            <td className="table-cell">
                                                {cert.is_valid ? (
                                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                                        Valid
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                                                        Revoked
                                                    </span>
                                                )}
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
