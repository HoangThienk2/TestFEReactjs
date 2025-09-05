/**
 * @fileoverview Application Constants and Configuration
 * @description Centralized configuration for the Currency Swap Application
 * @author 99Tech Candidate
 */

// ============================================================================
// APPLICATION CONFIGURATION
// ============================================================================

export const CONFIG = {
  API: {
    PRICES_URL: "https://interview.switcheo.com/prices.json",
    ICONS_BASE_URL:
      "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens",
    REQUEST_TIMEOUT: 10000,
  },
  UI: {
    PRICE_UPDATE_INTERVAL: 30000,
    ERROR_AUTO_HIDE_DELAY: 5000,
    ANIMATION_DURATION: 300,
    DEBOUNCE_DELAY: 300,
  },
  TRADING: {
    DEFAULT_SLIPPAGE: 0.005, // 0.5%
    SUCCESS_RATE: 0.9, // 90% success simulation
    MIN_TRANSACTION_DELAY: 2000,
    MAX_TRANSACTION_DELAY: 4000,
  },
};

// ============================================================================
// TOKEN CONFIGURATION
// ============================================================================

export const POPULAR_TOKENS = ["ETH", "WBTC", "USDC", "USDT", "ATOM", "OSMO"];

export const TOKEN_METADATA = {
  ETH: { name: "Ethereum", icon: "ETH.svg" },
  WBTC: { name: "Wrapped Bitcoin", icon: "WBTC.svg" },
  USDC: { name: "USD Coin", icon: "USDC.svg" },
  USDT: { name: "Tether USD", icon: "USDT.svg" },
  BUSD: { name: "Binance USD", icon: "BUSD.svg" },
  USD: { name: "US Dollar", icon: "USD.svg" },
  ATOM: { name: "Cosmos", icon: "ATOM.svg" },
  OSMO: { name: "Osmosis", icon: "OSMO.svg" },
  LUNA: { name: "Terra Luna", icon: "LUNA.svg" },
  SWTH: { name: "Switcheo", icon: "SWTH.svg" },
  bNEO: { name: "Binance NEO" },
  BLUR: { name: "Blur" },
  GMX: { name: "GMX" },
  STEVMOS: { name: "Staked EVMOS" },
  RATOM: { name: "Staked ATOM" },
  STRD: { name: "Stride" },
  EVMOS: { name: "Evmos" },
  IBCX: { name: "IBC Index" },
  IRIS: { name: "IRISnet" },
  ampLUNA: { name: "Amplified Luna" },
  KUJI: { name: "Kujira" },
  STOSMO: { name: "Staked Osmosis" },
  axlUSDC: { name: "Axelar USDC" },
  STATOM: { name: "Staked ATOM" },
  rSWTH: { name: "Reward SWTH" },
  STLUNA: { name: "Staked Luna" },
  LSI: { name: "Liquid Staking Index" },
  OKB: { name: "OKB Token" },
  OKT: { name: "OKExChain Token" },
  USC: { name: "USD Coin" },
  wstETH: { name: "Wrapped Staked ETH" },
  YieldUSD: { name: "Yield USD" },
  ZIL: { name: "Zilliqa" },
};

// ============================================================================
// UI CONSTANTS
// ============================================================================

export const DOM_ELEMENTS = {
  // Form elements
  SWAP_FORM: "swapForm",
  FROM_AMOUNT: "fromAmount",
  TO_AMOUNT: "toAmount",
  SWAP_BUTTON: "swapButton",
  MAX_BUTTON: "maxButton",
  SWAP_ARROW: "swapArrow",

  // Token selectors
  FROM_TOKEN_SELECTOR: "fromTokenSelector",
  TO_TOKEN_SELECTOR: "toTokenSelector",
  FROM_TOKEN_ICON: "fromTokenIcon",
  TO_TOKEN_ICON: "toTokenIcon",
  FROM_TOKEN_SYMBOL: "fromTokenSymbol",
  TO_TOKEN_SYMBOL: "toTokenSymbol",
  FROM_TOKEN_NAME: "fromTokenName",
  TO_TOKEN_NAME: "toTokenName",
  FROM_BALANCE: "fromBalance",
  TO_BALANCE: "toBalance",

  // Value displays
  FROM_USD_VALUE: "fromUsdValue",
  TO_USD_VALUE: "toUsdValue",
  EXCHANGE_RATE: "exchangeRate",
  EXCHANGE_INFO: "exchangeInfo",

  // Modals
  TOKEN_MODAL: "tokenModal",
  SUCCESS_MODAL: "successModal",
  TOKEN_SEARCH: "tokenSearch",
  TOKEN_LIST: "tokenList",
  POPULAR_TOKENS: "popularTokens",

  // Messages
  ERROR_MESSAGE: "errorMessage",
  ERROR_TEXT: "errorText",
  TX_HASH: "txHash",

  // Transaction details
  MINIMUM_RECEIVED: "minimumReceived",
  SWAP_ROUTE: "swapRoute",
  TRANSACTION_DETAILS: "transactionDetails",
};

// ============================================================================
// ERROR MESSAGES
// ============================================================================

export const ERROR_MESSAGES = {
  INVALID_AMOUNT: "Please enter a valid amount",
  INSUFFICIENT_BALANCE: "Insufficient balance",
  SELECT_TOKENS: "Please select both tokens",
  NETWORK_ERROR: "Network error. Please check your connection",
  TRANSACTION_FAILED: "Transaction failed due to network congestion",
  LOADING_FAILED: "Failed to load token data. Please refresh the page.",
  INITIALIZATION_FAILED:
    "Failed to initialize application. Please refresh the page.",
  UNEXPECTED_ERROR: "An unexpected error occurred. Please refresh the page.",
};

// ============================================================================
// SUCCESS MESSAGES
// ============================================================================

export const SUCCESS_MESSAGES = {
  TOKENS_LOADED: "tokens loaded successfully",
  PRICE_UPDATE: "Price update simulation completed",
  CONNECTION_RESTORED: "Connection restored",
  CONNECTION_LOST: "Connection lost",
  APP_INITIALIZED: "Currency Swap Application initialized successfully",
};
