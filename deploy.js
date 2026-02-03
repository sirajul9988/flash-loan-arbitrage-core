const hre = require("hardhat");

async function main() {
  // Aave V3 Pool Addresses Provider (Mainnet Ethereum example)
  const AAVE_POOL_PROVIDER = "0x2f39d218133AFaB8F2B819B1066c7E434Ad94E9e";

  const FlashArb = await hre.ethers.getContractFactory("FlashArb");
  const contract = await FlashArb.deploy(AAVE_POOL_PROVIDER);

  await contract.waitForDeployment();
  console.log("FlashArb deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
