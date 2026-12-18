const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function main() {
  if (!process.env.PINATA_JWT) {
    throw new Error("PINATA_JWT is required");
  }

  const metadataPath = path.join(
    __dirname,
    "..",
    "metadata",
    "skill-badge.json"
  );
  const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));

  const response = await fetch(
    "https://api.pinata.cloud/pinning/pinJSONToIPFS",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PINATA_JWT}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        pinataContent: metadata,
        pinataMetadata: {
          name: "Blockchain Skill Badge Metadata"
        }
      })
    }
  );

  if (!response.ok) {
    throw new Error(`Pinata failed (${response.status}): ${await response.text()}`);
  }

  const result = await response.json();
  console.log(`Pinned CID: ${result.IpfsHash}`);
  console.log(`Metadata URI: ipfs://${result.IpfsHash}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
