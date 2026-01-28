'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'
import { certificateAPI, authAPI } from '@/lib/api'
import {
    Award, LayoutDashboard, FilePlus, List, LogOut,
    User, FolderOpen, Tag, Calendar, Cpu, UserCheck, Download, CheckCircle
} from 'lucide-react'

const CATEGORIES = ['Developer', 'Data Analyst', 'AI-ML']

export default function GeneratePage() {
    const router = useRouter()
    const [admin, setAdmin] = useState(null)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [generatedCert, setGeneratedCert] = useState(null)

    const [formData, setFormData] = useState({
        student_name: '',
        project_title: '',
        category: 'Developer',
        start_date: '',
        end_date: '',
        technologies: '',
        instructor_name: ''
    })

    useEffect(() => {
        loadAdmin()
    }, [])

    const loadAdmin = async () => {
        try {
            const adminData = await authAPI.getMe()
            setAdmin(adminData)
            // Set default instructor name
            setFormData(prev => ({ ...prev, instructor_name: adminData.name }))
        } catch (error) {
            if (error.response?.status === 401) {
                router.push('/admin/login')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        setGeneratedCert(null)

        try {
            const result = await certificateAPI.generate(formData)
            setGeneratedCert(result)
            toast.success('Certificate generated successfully!')

            // Reset form
            setFormData({
                student_name: '',
                project_title: '',
                category: 'Developer',
                start_date: '',
                end_date: '',
                technologies: '',
                instructor_name: admin?.name || ''
            })
        } catch (error) {
            toast.error(error.response?.data?.detail || 'Failed to generate certificate')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDownload = () => {
        if (generatedCert) {
            const url = certificateAPI.getDownloadUrl(generatedCert.certificate_id)
            window.open(url, '_blank')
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
                        <Link href="/admin/dashboard" className="sidebar-link">
                            <LayoutDashboard className="w-5 h-5" />
                            Dashboard
                        </Link>
                        <Link href="/admin/generate" className="sidebar-link active">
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
                    <h1 className="text-3xl font-bold text-navy-900">Generate Certificate</h1>
                    <p className="text-gray-500">Fill in the details to generate a new certificate</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="card p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Student Name */}
                                <div className="md:col-span-2">
                                    <label className="input-label flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        Student Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="student_name"
                                        value={formData.student_name}
                                        onChange={handleChange}
                                        placeholder="Enter student's full name"
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Project Title */}
                                <div className="md:col-span-2">
                                    <label className="input-label flex items-center gap-2">
                                        <FolderOpen className="w-4 h-4" />
                                        Project Title
                                    </label>
                                    <input
                                        type="text"
                                        name="project_title"
                                        value={formData.project_title}
                                        onChange={handleChange}
                                        placeholder="Enter project title"
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="input-label flex items-center gap-2">
                                        <Tag className="w-4 h-4" />
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Technologies */}
                                <div>
                                    <label className="input-label flex items-center gap-2">
                                        <Cpu className="w-4 h-4" />
                                        Technologies Used
                                    </label>
                                    <input
                                        type="text"
                                        name="technologies"
                                        value={formData.technologies}
                                        onChange={handleChange}
                                        placeholder="Python, TensorFlow, React..."
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Start Date */}
                                <div>
                                    <label className="input-label flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="start_date"
                                        value={formData.start_date}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* End Date */}
                                <div>
                                    <label className="input-label flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="end_date"
                                        value={formData.end_date}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Instructor Name */}
                                <div className="md:col-span-2">
                                    <label className="input-label flex items-center gap-2">
                                        <UserCheck className="w-4 h-4" />
                                        Instructor / Authorized Signatory
                                    </label>
                                    <input
                                        type="text"
                                        name="instructor_name"
                                        value={formData.instructor_name}
                                        onChange={handleChange}
                                        placeholder="Enter instructor name"
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-4">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    {submitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin"></div>
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <FilePlus className="w-5 h-5" />
                                            Generate Certificate
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({
                                        student_name: '',
                                        project_title: '',
                                        category: 'Developer',
                                        start_date: '',
                                        end_date: '',
                                        technologies: '',
                                        instructor_name: admin?.name || ''
                                    })}
                                    className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
                                >
                                    Reset Form
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Generated Certificate Card */}
                    <div>
                        {generatedCert ? (
                            <div className="card p-6 border-2 border-green-200 bg-green-50">
                                <div className="flex items-center gap-2 text-green-700 mb-4">
                                    <CheckCircle className="w-6 h-6" />
                                    <span className="font-bold text-lg">Certificate Generated!</span>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Certificate ID</p>
                                        <p className="font-mono font-bold text-navy-900">{generatedCert.certificate_id}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Student</p>
                                        <p className="font-medium text-gray-800">{generatedCert.student_name}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Project</p>
                                        <p className="text-gray-800">{generatedCert.project_title}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <button
                                        onClick={handleDownload}
                                        className="btn-primary w-full flex items-center justify-center gap-2"
                                    >
                                        <Download className="w-5 h-5" />
                                        Download PDF
                                    </button>
                                    <Link
                                        href={`/verify/${generatedCert.certificate_id}`}
                                        target="_blank"
                                        className="btn-secondary w-full flex items-center justify-center gap-2"
                                    >
                                        View Verification Page
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <div className="card p-6">
                                <div className="text-center py-8">
                                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                                        <Award className="w-10 h-10 text-gray-400" />
                                    </div>
                                    <h3 className="font-medium text-gray-700 mb-2">Ready to Generate</h3>
                                    <p className="text-sm text-gray-500">
                                        Fill in the form and click "Generate Certificate" to create a new certificate.
                                    </p>
                                </div>

                                <div className="border-t border-gray-100 pt-4 mt-4">
                                    <h4 className="font-medium text-gray-700 mb-2">Certificate ID Format</h4>
                                    <p className="text-sm text-gray-500 font-mono bg-gray-50 p-2 rounded">
                                        NSP-[CATEGORY]-[YEAR]-[NUMBER]
                                    </p>
                                    <p className="text-xs text-gray-400 mt-2">
                                        Example: NSP-AIML-2025-0001
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}
