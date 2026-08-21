import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "FastAPI User App",
    description: "FastAPI user authentication test frontend",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}