const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voucher and SkillBadge", function () {
  const metadataURI = "ipfs://bafy-test-metadata-cid";

  async function deployTokens() {
    const [owner, recipient, other] = await ethers.getSigners();
    const Voucher = await ethers.getContractFactory("Voucher");
    const voucher = await Voucher.deploy(owner.address);
    await voucher.waitForDeployment();

    const SkillBadge = await ethers.getContractFactory("SkillBadge");
    const badge = await SkillBadge.deploy(owner.address, metadataURI);
    await badge.waitForDeployment();

    return { owner, recipient, other, voucher, badge };
  }

  it("lets only the owner mint vouchers and updates the recipient balance", async function () {
    const { owner, recipient, other, voucher } = await deployTokens();
    const amount = ethers.parseEther("100");

    await voucher.connect(owner).mint(recipient.address, amount);
    expect(await voucher.balanceOf(recipient.address)).to.equal(amount);

    await expect(voucher.connect(other).mint(recipient.address, 1))
      .to.be.revertedWithCustomError(voucher, "OwnableUnauthorizedAccount");
  });

  it("lets only the owner mint a badge and exposes its IPFS metadata URI", async function () {
    const { owner, recipient, other, badge } = await deployTokens();

    await badge.connect(owner).safeMint(recipient.address, 1);
    expect(await badge.ownerOf(1)).to.equal(recipient.address);
    expect(await badge.balanceOf(recipient.address)).to.equal(1);
    expect(await badge.tokenURI(1)).to.equal(metadataURI);

    await expect(badge.connect(other).safeMint(recipient.address, 2))
      .to.be.revertedWithCustomError(badge, "OwnableUnauthorizedAccount");
  });

  it("rejects badge transfer and safe transfer", async function () {
    const { owner, recipient, other, badge } = await deployTokens();

    await badge.connect(owner).safeMint(recipient.address, 1);

    await expect(
      badge.connect(recipient).transferFrom(recipient.address, other.address, 1)
    ).to.be.revertedWithCustomError(badge, "SkillBadgeNotTransferable");

    await expect(
      badge.connect(recipient).safeTransferFrom(
        recipient.address,
        other.address,
        1
      )
    ).to.be.revertedWithCustomError(badge, "SkillBadgeNotTransferable");
  });
});
