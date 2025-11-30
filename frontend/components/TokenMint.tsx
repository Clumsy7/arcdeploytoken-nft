"use client";
import { useState } from "react";
import { ethers } from "ethers";
import { ARC_TOKEN_ADDRESS, ARC_TOKEN_ABI } from "../utils/constants";
import { Coins, Loader2, ExternalLink } from "lucide-react";

export default function TokenMint({ signer }: { signer: any }) {
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [txHash, setTxHash] = useState("");
    const [error, setError] = useState("");

    const mintToken = async () => {
        if (!signer) return;
        setLoading(true);
        setError("");
        setTxHash("");

        try {
            const contract = new ethers.Contract(ARC_TOKEN_ADDRESS, ARC_TOKEN_ABI, signer);
            const amountWei = ethers.parseEther(amount);

            const tx = await contract.mint(amountWei);
            await tx.wait();

            setTxHash(tx.hash);
        } catch (err: any) {
            console.error(err);
            // Ignore network change error as it's often a false positive during connection
            if (err.message && err.message.includes("network changed")) {
                return;
            }
            setError(err.reason || err.message || "Mint failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                    <Coins size={24} />
                </div>
                <h2 className="text-xl font-bold">Mint ARC Token</h2>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.0"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>

                <button
                    onClick={mintToken}
                    disabled={!signer || loading || !amount}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : "Mint Tokens"}
                </button>

                {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {txHash && (
                    <div className="p-3 rounded-lg bg-green-500/10 text-green-400 text-sm flex items-center justify-between">
                        <span>Mint Successful!</span>
                        <a
                            href={`https://testnet.arcscan.app/tx/${txHash}`} // Correct explorer
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:underline"
                        >
                            View <ExternalLink size={14} />
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
