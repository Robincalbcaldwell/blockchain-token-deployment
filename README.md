# Blockchain Token Deployment

Repository maintained by Robincalbcaldwell.

This Hardhat project deploys:

- `Voucher` (`VCH`): an OpenZeppelin ERC-20 with owner-only `mint`.
- `SkillBadge` (`SKILL`): an OpenZeppelin ERC-721 that can be minted by the owner but cannot be transferred or burned.

## Install and test

```powershell
npm.cmd install
npm.cmd run compile
npm.cmd test
npm.cmd run evidence
```

The evidence command deploys both contracts to the local Hardhat network, mints 100 VCH and badge 1 to the test wallet, prints balances and metadata, and confirms that badge transfer fails.

## Publish metadata to IPFS

1. Create a Pinata account and JWT.
2. Copy `.env.example` to `.env`.
3. Set `PINATA_JWT`.
4. Run `npm.cmd run pin:metadata`.
5. Copy the printed `Metadata URI` into `SKILL_BADGE_METADATA_URI`.

The metadata JSON is in `metadata/skill-badge.json`.

## Deploy to Sepolia

1. Set `SEPOLIA_RPC_URL`, `PRIVATE_KEY`, and `SKILL_BADGE_METADATA_URI` in `.env`.
2. Run `npx.cmd hardhat run scripts/deploy.js --network sepolia`.
3. Save the two deployed addresses and transaction hashes.
4. In MetaMask, import the test wallet private key only in a local test environment. Never commit `.env`.

## Evidence

Capture screenshots of:

1. `npm.cmd test` passing.
2. `npm.cmd run evidence` showing voucher balance, badge owner, metadata URI, and failed transfer.
3. The deployed contracts in Sepolia Etherscan.
4. The test wallet holding both tokens.
5. The metadata CID opened through an IPFS gateway.

