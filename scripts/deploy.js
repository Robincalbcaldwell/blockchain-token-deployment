const { ethers } = require("hardhat");

async function main() {
  const metadataURI = process.env.SKILL_BADGE_METADATA_URI;
  if (!metadataURI) {
    throw new Error(
      "SKILL_BADGE_METADATA_URI is required (for example, ipfs://YOUR_CID)"
    );
  }

  const [deployer] = await ethers.getSigners();
  console.log(`Deploying from ${deployer.address}`);

  const Voucher = await ethers.getContractFactory("Voucher");
  const voucher = await Voucher.deploy(deployer.address);
  await voucher.waitForDeployment();
  console.log(`Voucher: ${await voucher.getAddress()}`);

  const SkillBadge = await ethers.getContractFactory("SkillBadge");
  const badge = await SkillBadge.deploy(deployer.address, metadataURI);
  await badge.waitForDeployment();
  console.log(`SkillBadge: ${await badge.getAddress()}`);
  console.log(`Metadata URI: ${metadataURI}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
