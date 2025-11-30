import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Arc Mint dApp",
    description: "Mint Tokens and NFTs on Arc Testnet",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                {children}
                <div className="fixed bottom-4 left-4 z-50 font-bold italic text-lg text-gray-500 hover:text-white hover:scale-110 transition-all duration-300 cursor-default select-none font-serif tracking-wider">
                    Builder : Clumsy
                </div>
            </body>
        </html>
    );
}
