# Arc Testnet Minting dApp

This project contains a full-stack dApp for minting ERC-20 tokens and ERC-721 NFTs on the Arc Testnet.

## Prerequisites
- Node.js (v18 or later)
- Metamask installed in your browser

## Project Structure
- `contracts/`: Hardhat project for smart contracts.
- `frontend/`: Next.js application for the user interface.

## Setup Instructions

### 1. Smart Contracts
1. Open a terminal and navigate to the `contracts` folder:
   ```bash
   cd contracts
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - Rename `.env.example` to `.env`.
   - Fill in your `PRIVATE_KEY`.
   - Update `RPC_URL` and `CHAIN_ID` with the Arc Testnet details.
4. Deploy Contracts:
   ```bash
   npx hardhat run scripts/deploy.js --network arcTestnet
   ```
   **IMPORTANT:** Copy the deployed addresses of `ArcToken` and `ArcNFT` from the console output.

### 2. Frontend
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update Constants:
   - Open `frontend/utils/constants.ts`.
   - Paste the `ARC_TOKEN_ADDRESS` and `ARC_NFT_ADDRESS` you got from the deployment step.
   - Update `ARC_RPC_URL` and `ARC_CHAIN_ID` with the correct values.
4. Run the App:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features
- **Wallet Connection**: Connects to Metamask and prompts to switch to Arc Testnet if on the wrong network.
- **Token Mint**: Mint ERC-20 tokens with a transaction limit.
- **NFT Mint**: Upload an image (dummy IPFS) and mint an NFT.

## Notes
- **IPFS**: The image upload is currently a simulation. For real production usage, integrate a service like Pinata or NFT.Storage in `frontend/components/NFTMint.tsx`.
- **Network Details**: Ensure you have the correct RPC URL and Chain ID for Arc Testnet.
