export const TOKEN_FACTORY_ADDRESS = "0x437fEd6e9BAE6A66fAb55506234195106Aec9181"; // Update after deploy
export const ARC_NFT_ADDRESS = "0xE067B54c1B8749e450E397B6E243eE116Bd1518E";     // Update after deploy

export const TOKEN_FACTORY_ABI = [
    "function deployToken(string memory name, string memory symbol, uint256 initialSupply) external returns (address)",
    "event TokenDeployed(address indexed tokenAddress, string name, string symbol, uint256 initialSupply, address indexed owner)"
];

export const ARC_NFT_ABI = [
    "function mint(string memory tokenURI) public returns (uint256)"
];

export const ARC_CHAIN_ID = 5042002; // Arc Testnet Chain ID
export const ARC_RPC_URL = "https://rpc.testnet.arc.network"; // Arc Testnet RPC

export const ARC_TOKEN_ADDRESS = "0x251A78014c20A965765F6869cd9085431c8105E2"; // Update after deploy
export const ARC_TOKEN_ABI = [
    "function mint(uint256 amount) external",
    "function balanceOf(address account) external view returns (uint256)",
    "function decimals() external view returns (uint8)",
    "function symbol() external view returns (string)",
    "function name() external view returns (string)"
];
