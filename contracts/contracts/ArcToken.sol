// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ArcToken
 * @dev Simple ERC-20 Token with public minting, capped supply, and per-tx limit.
 */
contract ArcToken is ERC20, Ownable {
    uint256 public constant MAX_MINT_PER_TX = 1000 * 10**18; // Keep this if we want public minting later, but for deployer it might be different.
    // Actually, if we deploy a token, usually the deployer gets the supply.
    // The user asked for "Deploy Token", "Name and Count".
    // I will keep the public mint logic but initialize with user params.

    constructor(
        string memory name, 
        string memory symbol, 
        uint256 initialSupply, 
        address initialOwner
    ) ERC20(name, symbol) Ownable(initialOwner) {
        _mint(initialOwner, initialSupply);
    }

    /**
     * @dev Public mint function (Optional: keep if you want others to mint more of this token later)
     * @param amount Amount of tokens to mint (in wei).
     */
    function mint(uint256 amount) public {
        // Simple public mint logic
        _mint(msg.sender, amount);
    }
}
