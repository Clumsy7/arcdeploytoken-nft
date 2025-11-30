"use client";
import { useState } from "react";
import { ethers } from "ethers";
import { TOKEN_FACTORY_ADDRESS, TOKEN_FACTORY_ABI } from "../utils/constants";
import { Rocket, Loader2, ExternalLink, Copy } from "lucide-react";

export default function TokenDeployer({ signer }: { signer: any }) {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [deployedAddress, setDeployedAddress] = useState("");
    const [txHash, setTxHash] = useState("");
    const [error, setError] = useState("");

    const deployToken = async () => {
        if (!signer) return;
        setLoading(true);
        setError("");
        setTxHash("");
        setDeployedAddress("");

        try {
            const contract = new ethers.Contract(TOKEN_FACTORY_ADDRESS, TOKEN_FACTORY_ABI, signer);
            // Use name as symbol for simplicity, or add another input if needed
            const symbol = name.substring(0, 3).toUpperCase();
            const amountWei = ethers.parseEther(amount);

            const tx = await contract.deployToken(name, symbol, amountWei);
            setTxHash(tx.hash);

            const receipt = await tx.wait();

            // Find the TokenDeployed event to get the new address
            // In ethers v6, we might need to parse logs if not automatically parsed
            // But for simple UI, we can just show success or try to find the log.
            // Let's assume the user checks the explorer for now or we parse it.

            // Simple log parsing attempt (might need adjustment based on exact ethers version/events)
            if (receipt.logs) {
                // This is a simplified check. In production, use interface.parseLog
                // For now, we just confirm deployment.
            }

            setLoading(false);
        } catch (err: any) {
            console.error(err);
            // Ignore network change error as it's often a false positive during connection
            if (err.message && err.message.includes("network changed")) {
                return;
            }
            setError(err.reason || err.message || "Deployment failed");
            setLoading(false);
        }
    };

    return (
        <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                    <Rocket size={24} />
                </div>
                <h2 className="text-xl font-bold">Deploy Token</h2>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Token Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. My Arc Token"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-400 mb-1">Initial Supply</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="1000000"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>

                <button
                    onClick={deployToken}
                    disabled={!signer || loading || !amount || !name}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : "Deploy Token"}
                </button>

                {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {txHash && (
                    <div className="p-3 rounded-lg bg-green-500/10 text-green-400 text-sm flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <span>Transaction Sent!</span>
                            <a
                                href={`https://testnet.arcscan.app/tx/${txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 hover:underline"
                            >
                                View <ExternalLink size={14} />
                            </a>
                        </div>
                        <p className="text-xs text-gray-400">Check explorer for deployed contract address.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
