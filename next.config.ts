import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	turbopack: {
		// Prevent Next from inferring a workspace root from other lockfiles on this machine.
		root: __dirname,
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "api.dicebear.com",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
