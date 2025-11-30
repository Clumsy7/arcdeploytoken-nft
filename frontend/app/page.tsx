"use client";
import { useState } from "react";
import WalletConnect from "@/components/WalletConnect";
import TokenDeployer from "@/components/TokenDeployer";
import NFTMint from "@/components/NFTMint";

export default function Home() {
    const [provider, setProvider] = useState<any>(null);
    const [signer, setSigner] = useState<any>(null);
    const [address, setAddress] = useState<string>("");
    const [view, setView] = useState<'home' | 'token' | 'nft'>('home');

    return (
        <main className="flex min-h-screen flex-col items-center p-8 md:p-24 relative overflow-hidden group">
            {/* Interactive Background Logo */}
            {/* Interactive Background */}
            <div className="fixed inset-0 z-[-1] pointer-events-none">
                <div className="absolute inset-0 transition-all duration-1000 ease-in-out filter blur-xl group-hover:blur-sm opacity-40 group-hover:opacity-60 scale-110">
                    <img
                        src="/premium-bg.png"
                        alt="Premium Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Dark overlay to ensure text readability */}
                <div className="absolute inset-0 bg-black/70" />
            </div>

            <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-10">
                <div className="flex items-center gap-4">
                    {view !== 'home' && (
                        <button
                            onClick={() => setView('home')}
                            className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/50 text-gray-400 hover:text-white transition-all"
                        >
                            ← Back
                        </button>
                    )}
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 cursor-pointer" onClick={() => setView('home')}>
                        Arc Mint Station
                    </h1>
                </div>
                <div className="mt-4 lg:mt-0">
                    <WalletConnect
                        setProvider={setProvider}
                        setSigner={setSigner}
                        setAddress={setAddress}
                    />
                </div>
            </div>

            <div className="w-full max-w-5xl flex flex-col items-center justify-center min-h-[60vh]">
                {view === 'home' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                        {/* Deploy Token Card */}
                        <div
                            onClick={() => setView('token')}
                            className="group/card relative p-8 rounded-3xl bg-gray-900/40 border border-gray-800 hover:border-blue-500/50 cursor-pointer transition-all duration-500 hover:transform hover:scale-[1.02] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-500/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 flex flex-col items-center text-center gap-6">
                                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-400 group-hover/card:scale-110 transition-transform duration-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-2 group-hover/card:text-blue-400 transition-colors">Deploy Token</h2>
                                    <p className="text-gray-400">Launch your own ERC-20 token on Arc Testnet instantly.</p>
                                </div>
                            </div>
                        </div>

                        {/* Mint NFT Card */}
                        <div
                            onClick={() => setView('nft')}
                            className="group/card relative p-8 rounded-3xl bg-gray-900/40 border border-gray-800 hover:border-purple-500/50 cursor-pointer transition-all duration-500 hover:transform hover:scale-[1.02] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-500/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 flex flex-col items-center text-center gap-6">
                                <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-400 group-hover/card:scale-110 transition-transform duration-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-2 group-hover/card:text-purple-400 transition-colors">Mint NFT</h2>
                                    <p className="text-gray-400">Create and mint unique NFTs on the Arc network.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'token' && (
                    <div className="w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <TokenDeployer signer={signer} />
                    </div>
                )}

                {view === 'nft' && (
                    <div className="w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <NFTMint signer={signer} />
                    </div>
                )}
            </div>
        </main>
    );
}
