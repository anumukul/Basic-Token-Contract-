async function main(){
    const [owner] = await ethers.getSigners();

    const token = await ethers.getContractFactory("Token");

    const hardhatToken = await token.deploy();

    console.log("Deploying contract");

    await hardhatToken.waitForDeployment();

   
    console.log("Contract deployed at:", await hardhatToken.getAddress());
}

main().then(() => process.exit(0)).catch((error) => {
    console.log(error);
    process.exit(1);
});