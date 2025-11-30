"use client";
import { useState } from "react";
import { ethers } from "ethers";
import { ARC_NFT_ADDRESS, ARC_NFT_ABI } from "../utils/constants";
import { Image as ImageIcon, Loader2, ExternalLink, Upload } from "lucide-react";

export default function NFTMint({ signer }: { signer: any }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [txHash, setTxHash] = useState("");
    const [error, setError] = useState("");

    const uploadToIPFS = async (file: File) => {
        // DUMMY IMPLEMENTATION
        // In a real app, use Pinata or NFT.Storage here.
        console.log("Uploading to IPFS...", file.name);
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay
        return `ipfs://QmDummyHash/${file.name}`;
    };

    const mintNFT = async () => {
        if (!signer || !file) return;
        setLoading(true);
        setError("");
        setTxHash("");

        try {
            const tokenURI = await uploadToIPFS(file);

            const contract = new ethers.Contract(ARC_NFT_ADDRESS, ARC_NFT_ABI, signer);
            const tx = await contract.mint(tokenURI);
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
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                    <ImageIcon size={24} />
                </div>
                <h2 className="text-xl font-bold">Mint NFT</h2>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-400 mb-1">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    />
                </div>

                <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-purple-500/50 transition-all cursor-pointer relative">
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                        <Upload size={24} />
                        <span className="text-sm">{file ? file.name : "Click to upload image"}</span>
                    </div>
                </div>

                <button
                    onClick={mintNFT}
                    disabled={!signer || loading || !file}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : "Mint NFT"}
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
