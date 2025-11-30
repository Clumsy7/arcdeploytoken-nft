const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying contracts with the account:", deployer.address);

    // Deploy TokenFactory
    const TokenFactory = await hre.ethers.getContractFactory("TokenFactory");
    const tokenFactory = await TokenFactory.deploy();
    await tokenFactory.waitForDeployment();
    console.log("TokenFactory deployed to:", tokenFactory.target);

    // Deploy ArcNFT (Keep NFT as is)
    const arcNFT = await hre.ethers.deployContract("ArcNFT");
    await arcNFT.waitForDeployment();
    console.log("ArcNFT deployed to:", arcNFT.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
