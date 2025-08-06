const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("deployment", function(){
    let owner;
    let hardhatToken;
    let addr1;
    let addr2;


    beforeEach(async function(){
        [owner,addr1,addr2] = await ethers.getSigners();
        const token = await ethers.getContractFactory("Token");
        hardhatToken = await token.deploy();
        await hardhatToken.waitForDeployment();
    });

    it("should assign the total supply to the owner", async function(){
        expect(await hardhatToken.balanceOf(owner.address))
            .to.equal(await hardhatToken.totalSupply());
    });

    it("Should transfer token between address", async function(){

        await hardhatToken.transfer(addr1,500);

        expect(await hardhatToken.balanceOf(addr1)).to.equal(500);


    })

    it("should revert the transaction in case of insufficient balance", async function(){


        await expect(hardhatToken.connect(addr1).transfer(addr2,50)).to.revertedWith("Not enough tokens");

        

        
    })

    it("should update the balance after transfer", async function(){



        await hardhatToken.transfer(addr1,1000);

        expect(await hardhatToken.balanceOf(owner)).to.equal(19000);


        await hardhatToken.connect(addr1).transfer(addr2,500);

         expect(await hardhatToken.balanceOf(addr1)).to.equal(500);


        expect(await hardhatToken.balanceOf(addr2)).to.equal(500);




        
    })
});