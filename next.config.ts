import type { NextConfig } from "next";
const securityHeaders = [
 { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" },
 { key: "Referrer-Policy", value: "no-referrer" },
 { key: "X-Content-Type-Options", value: "nosniff" },
 { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
 { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
 { key: "X-Frame-Options", value: "DENY" }
];
const nextConfig: NextConfig = { reactStrictMode: true, async headers(){ return [{ source: "/(.*)", headers: securityHeaders }]; } };
export default nextConfig;
