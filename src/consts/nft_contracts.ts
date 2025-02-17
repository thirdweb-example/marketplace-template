import type { Chain } from "thirdweb";
import { base } from "./chains";

export type NftContract = {
  address: string;
  chain: Chain;
  type: "ERC1155" | "ERC721";

  title?: string;
  description?: string;
  thumbnailUrl?: string;
  slug?: string;
};

/**
 * Below is a list of all NFT contracts supported by your marketplace(s)
 * This is of course hard-coded for demo purpose
 *
 * In reality, the list should be dynamically fetched from your own data source
 */
export const NFT_CONTRACTS: NftContract[] = [
  {
    address: "0x430eFc1804C752D9Af03d6886D3339506FADC957",
    chain: base,
    title: "Deforum X3",
    thumbnailUrl:
      "",
    type: "ERC721",
  },
];
