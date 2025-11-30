// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./ArcToken.sol";

contract TokenFactory {
    event TokenDeployed(address indexed tokenAddress, string name, string symbol, uint256 initialSupply, address indexed owner);

    function deployToken(string memory name, string memory symbol, uint256 initialSupply) external returns (address) {
        ArcToken newToken = new ArcToken(name, symbol, initialSupply, msg.sender);
        emit TokenDeployed(address(newToken), name, symbol, initialSupply, msg.sender);
        return address(newToken);
    }
}
