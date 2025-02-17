import type { Chain } from "thirdweb";
import { base } from "./chains";

type MarketplaceContract = {
  address: string;
  chain: Chain;
};

/**
 * You need a marketplace contract on each of the chain you want to support
 * Only list one marketplace contract address for each chain
 */
export const MARKETPLACE_CONTRACTS: MarketplaceContract[] = [
  {
    address: "0x101614681112fDFA4e1F003B5f2b1cE88c7ff229",
    chain: base,
  }
];
