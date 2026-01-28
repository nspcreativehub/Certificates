import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
    title: 'NSP Creative Hub - Certificate Generation',
    description: 'Professional Certificate Generation System by NSP Creative Hub',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-gray-50">
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#1a365d',
                            color: '#fff',
                        },
                        success: {
                            iconTheme: {
                                primary: '#c9a227',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
                {children}
            </body>
        </html>
    )
}
