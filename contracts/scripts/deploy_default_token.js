const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying default ArcToken with account:", deployer.address);

    const ArcToken = await hre.ethers.getContractFactory("ArcToken");
    // Constructor: name, symbol, initialSupply, initialOwner
    const initialSupply = hre.ethers.parseEther("1000000");
    const token = await ArcToken.deploy("Arc Token", "ARC", initialSupply, deployer.address);
    await token.waitForDeployment();

    console.log("Default ArcToken deployed to:", token.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
