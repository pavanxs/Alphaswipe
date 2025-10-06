export const HARDCODED_WALLET_ADDRESS = "0x04BEE381aFE5F1dc641dFFb6c2d8F2E150Ad7aE7";
export const DEFAULT_NETWORK = "base";
export const DEFAULT_COIN = "usdc";

// Different addresses for different coin types
export const SETTLE_ADDRESSES = {
  // Ethereum address for tokens on Base/Ethereum
  ethereum: "0x04BEE381aFE5F1dc641dFFb6c2d8F2E150Ad7aE7",
  // Bitcoin address for BTC
  bitcoin: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa", // Example BTC address - replace with your actual BTC address
  // Default fallback
  default: "0x04BEE381aFE5F1dc641dFFb6c2d8F2E150Ad7aE7"
};

// Helper function to get the correct settle address based on coin type
export const getSettleAddress = (coin: string): string => {
  const coinLower = coin.toLowerCase();

  if (coinLower === 'btc') {
    return SETTLE_ADDRESSES.bitcoin;
  } else if (['eth', 'usdc', 'usdt', 'dai'].includes(coinLower)) {
    return SETTLE_ADDRESSES.ethereum;
  }

  return SETTLE_ADDRESSES.default;
};
