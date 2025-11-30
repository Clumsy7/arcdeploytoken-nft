"use client";
import { useState } from "react";
import { ethers } from "ethers";
import { ARC_CHAIN_ID } from "../utils/constants";

interface WalletConnectProps {
    setProvider: (provider: any) => void;
    setSigner: (signer: any) => void;
    setAddress: (address: string) => void;
}

export default function WalletConnect({
    setProvider,
    setSigner,
    setAddress,
}: WalletConnectProps) {
    const [isConnected, setIsConnected] = useState(false);
    const [currentAddress, setCurrentAddress] = useState("");

    const connectWallet = async () => {
        if (typeof window.ethereum !== "undefined") {
            try {
                const provider = new ethers.BrowserProvider(window.ethereum);
                const accounts = await provider.send("eth_requestAccounts", []);
                const signer = await provider.getSigner();
                const address = await signer.getAddress();

                setProvider(provider);
                setSigner(signer);
                setAddress(address);
                setCurrentAddress(address);
                setIsConnected(true);

                checkNetwork(provider);
            } catch (error) {
                console.error("Connection error:", error);
            }
        } else {
            alert("Please install Metamask!");
        }
    };

    const checkNetwork = async (provider: any) => {
        const network = await provider.getNetwork();
        // Use a local variable to avoid TS narrowing the constant to 'never'
        const targetChainId = ARC_CHAIN_ID;

        if (Number(network.chainId) !== targetChainId) {
            if (!window.ethereum) return;

            try {
                await window.ethereum.request({
                    method: "wallet_switchEthereumChain",
                    params: [{ chainId: "0x" + targetChainId.toString(16) }],
                });
            } catch (switchError: any) {
                // This error code indicates that the chain has not been added to MetaMask.
                if (switchError.code === 4902) {
                    alert("Please add Arc Testnet to your wallet manually or update the code with wallet_addEthereumChain parameters.");
                } else {
                    alert("Please switch to Arc Testnet!");
                }
            }
        }
    };

    return (
        <div className="flex items-center gap-4">
            <a
                href="https://faucet.circle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full text-sm font-semibold text-blue-400 border border-blue-500/50 hover:bg-blue-500/10 hover:border-blue-400 transition-all shadow-sm hover:shadow-blue-500/20"
            >
                Faucet
            </a>
            <button
                onClick={connectWallet}
                disabled={isConnected}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${isConnected
                    ? "bg-green-500/20 text-green-400 border border-green-500/50 cursor-default"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-500/30"
                    }`}
            >
                {isConnected
                    ? `${currentAddress.slice(0, 6)}...${currentAddress.slice(-4)}`
                    : "Connect Wallet"}
            </button>
        </div>
    );
}
