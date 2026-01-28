const nextConfig = {
    reactStrictMode: true,
    output: 'export',
    images: {
        unoptimized: true,
    },
    // async rewrites() {
    //     return [
    //         {
    //             source: '/api/:path*',
    //             destination: process.env.NEXT_PUBLIC_API_URL
    //                 ? `${process.env.NEXT_PUBLIC_API_URL}/api/:path*`
    //                 : 'http://localhost:8000/api/:path*',
    //         },
    //     ]
    // },
}

module.exports = nextConfig
