const { ethers } = require("hardhat");

async function main() {
  const [owner, testWallet, otherWallet] = await ethers.getSigners();
  const metadataURI = "ipfs://bafy-test-metadata-cid";

  const Voucher = await ethers.getContractFactory("Voucher");
  const voucher = await Voucher.deploy(owner.address);
  await voucher.waitForDeployment();

  const SkillBadge = await ethers.getContractFactory("SkillBadge");
  const badge = await SkillBadge.deploy(owner.address, metadataURI);
  await badge.waitForDeployment();

  const voucherAmount = ethers.parseEther("100");
  await voucher.connect(owner).mint(testWallet.address, voucherAmount);
  await badge.connect(owner).safeMint(testWallet.address, 1);

  console.log(`Voucher address: ${await voucher.getAddress()}`);
  console.log(`Voucher balance: ${ethers.formatEther(await voucher.balanceOf(testWallet.address))} VCH`);
  console.log(`SkillBadge address: ${await badge.getAddress()}`);
  console.log(`Badge owner: ${await badge.ownerOf(1)}`);
  console.log(`Badge metadata: ${await badge.tokenURI(1)}`);

  try {
    await badge
      .connect(testWallet)
      .transferFrom(testWallet.address, otherWallet.address, 1);
    throw new Error("Unexpected: badge transfer succeeded");
  } catch (error) {
    if (!error.message.includes("SkillBadgeNotTransferable")) {
      throw error;
    }
    console.log("Badge transfer: FAILED AS EXPECTED");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
