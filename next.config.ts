import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'image.tmdb.org',
				port: '',
				pathname: '/t/p/**',
				search: ''
			},
			{
				protocol: 'https',
				hostname: 'streamed.pk',
				port: '',
				pathname: '/**',
				search: ''
			},
			{
				protocol: 'https',
				hostname: 's4.anilist.co',
				port: '',
				pathname: '/**',
				search: ''
			}
		]
	},
	async headers() {
		const scripts =
			process.env.NODE_ENV === 'development'
				? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
				: "script-src 'self' 'unsafe-inline'";
		const connect =
			process.env.NODE_ENV === 'development'
				? "connect-src 'self' https://va.vercel-scripts.com"
				: "connect-src 'self'";

		return [
			{
				source: '/(.*)',
				headers: [
					{
						key: 'Content-Security-Policy',
						value: `default-src 'self'; img-src 'self' data: https://image.tmdb.org https://streamed.pk; frame-src https://vidfast.vc https://embed.st; ${scripts}; style-src 'self' 'unsafe-inline'; ${connect}; font-src 'self' data:;`
					}
				]
			}
		];
	}
};

export default nextConfig;
