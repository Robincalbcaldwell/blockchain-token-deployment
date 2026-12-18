// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title SkillBadge
/// @notice A soulbound ERC-721 badge that can be minted but never transferred.
contract SkillBadge is ERC721, Ownable {
    error SkillBadgeNotTransferable();

    string private _metadataURI;

    constructor(address initialOwner, string memory metadataURI)
        ERC721("Skill Badge", "SKILL")
        Ownable(initialOwner)
    {
        _metadataURI = metadataURI;
    }

    function safeMint(address to, uint256 tokenId) external onlyOwner {
        _safeMint(to, tokenId);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override
        returns (string memory)
    {
        _requireOwned(tokenId);
        return _metadataURI;
    }

    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0)) {
            revert SkillBadgeNotTransferable();
        }
        return super._update(to, tokenId, auth);
    }
}
