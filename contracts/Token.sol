//SPDX-License-Identifier:MIT

pragma solidity >=0.8.0 <=0.9.0;

import "hardhat/console.sol";

contract Token {
    string public tokenName = "Anubhav";

    uint public totalSupply = 20000;

    address public owner;
    mapping(address => uint) public balances;

    constructor() {
        owner = msg.sender;
        balances[owner] = 20000;
    }

    function transfer(address _to, uint _amount) external {
        console.log("Transferring %s tokens to %s address", _amount, _to);
        require(balances[msg.sender] > _amount, "Not enough tokens");

        balances[_to] += _amount;
        balances[msg.sender] -= _amount;
    }

    function balanceOf(address _addr) external view returns (uint) {
        return balances[_addr];
    }
}
