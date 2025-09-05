/**
 * @fileoverview Currency Swap Application - Main Entry Point
 * @description Professional currency swap interface with modular architecture
 * @author 99Tech Candidate
 * @version 2.0.0
 */

// ============================================================================
// CONFIGURATION & CONSTANTS
// ============================================================================

const CONFIG = {
  API: {
    PRICES_URL: "https://interview.switcheo.com/prices.json",
    ICONS_BASE_URL:
      "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens",
    REQUEST_TIMEOUT: 10000,
  },
  UI: {
    PRICE_UPDATE_INTERVAL: 30000,
    ERROR_AUTO_HIDE_DELAY: 5000,
    DEBOUNCE_DELAY: 300,
  },
  TRADING: {
    DEFAULT_SLIPPAGE: 0.005,
    SUCCESS_RATE: 0.9,
    MIN_TRANSACTION_DELAY: 2000,
    MAX_TRANSACTION_DELAY: 4000,
  },
};

const POPULAR_TOKENS = ["ETH", "WBTC", "USDC", "USDT", "ATOM", "OSMO"];

const TOKEN_METADATA = {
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
// UTILITY FUNCTIONS
// ============================================================================

const Utils = {
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  formatCurrency(amount, decimals = 2) {
    if (typeof amount !== "number" || isNaN(amount)) return "$0.00";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  },

  formatNumber(num, maxDecimals = 6) {
    if (typeof num !== "number" || isNaN(num)) return "0";
    if (num === 0) return "0";
    if (num < 0.000001) return num.toExponential(2);
    return parseFloat(num.toFixed(maxDecimals)).toString();
  },

  generateRandomBalance() {
    return (Math.random() * 1000).toFixed(4);
  },

  generateTxHash() {
    const chars = "0123456789abcdef";
    let hash = "0x";
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash.substring(0, 10) + "..." + hash.substring(hash.length - 8);
  },

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  isValidNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value) && value > 0;
  },
};

// ============================================================================
// MAIN APPLICATION CLASS
// ============================================================================

/**
 * Main Currency Swap Application Class
 * Handles all swap functionality with professional architecture
 */
class CurrencySwapApp {
  constructor() {
    // Application state
    this.tokens = [];
    this.prices = {};
    this.selectedFromToken = null;
    this.selectedToToken = null;
    this.isLoading = false;
    this.currentSelector = null;
    this.priceUpdateInterval = null;

    // Bind methods to maintain context
    this.debouncedCalculateToAmount = Utils.debounce(
      this.calculateToAmount.bind(this),
      CONFIG.UI.DEBOUNCE_DELAY
    );

    this.init();
  }

  async init() {
    await this.loadTokenData();
    this.setupEventListeners();
    this.populatePopularTokens();
  }

  // Load token prices and prepare token data
  async loadTokenData() {
    try {
      // Fetch token prices from Switcheo API
      const response = await fetch(
        "https://interview.switcheo.com/prices.json"
      );
      const pricesData = await response.json();

      // Process prices data
      const priceMap = {};
      pricesData.forEach((item) => {
        if (
          !priceMap[item.currency] ||
          new Date(item.date) > new Date(priceMap[item.currency].date)
        ) {
          priceMap[item.currency] = item;
        }
      });

      this.prices = priceMap;

      // Create tokens array with available tokens
      this.tokens = Object.keys(priceMap)
        .map((currency) => ({
          symbol: currency,
          name: this.getTokenName(currency),
          price: priceMap[currency].price,
          icon: this.getTokenIcon(currency),
          balance: this.generateRandomBalance(), // Simulate user balance
        }))
        .sort((a, b) => a.symbol.localeCompare(b.symbol));

      console.log("Loaded tokens:", this.tokens.length);
    } catch (error) {
      console.error("Error loading token data:", error);
      this.showError("Failed to load token data. Please refresh the page.");
    }
  }

  // Get token icon URL from Switcheo repository
  getTokenIcon(symbol) {
    const iconMap = {
      ETH: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ETH.svg",
      WBTC: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/WBTC.svg",
      USDC: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USDC.svg",
      USDT: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USDT.svg",
      BUSD: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BUSD.svg",
      USD: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USD.svg",
      ATOM: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ATOM.svg",
      OSMO: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/OSMO.svg",
      LUNA: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/LUNA.svg",
      SWTH: "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/SWTH.svg",
    };

    return (
      iconMap[symbol] ||
      `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${symbol}.svg`
    );
  }

  // Get human-readable token names
  getTokenName(symbol) {
    const nameMap = {
      ETH: "Ethereum",
      WBTC: "Wrapped Bitcoin",
      USDC: "USD Coin",
      USDT: "Tether USD",
      BUSD: "Binance USD",
      USD: "US Dollar",
      ATOM: "Cosmos",
      OSMO: "Osmosis",
      LUNA: "Terra Luna",
      SWTH: "Switcheo",
      bNEO: "Binance NEO",
      BLUR: "Blur",
      GMX: "GMX",
      STEVMOS: "Staked EVMOS",
      RATOM: "Staked ATOM",
      STRD: "Stride",
      EVMOS: "Evmos",
      IBCX: "IBC Index",
      IRIS: "IRISnet",
      ampLUNA: "Amplified Luna",
      KUJI: "Kujira",
      STOSMO: "Staked Osmosis",
      axlUSDC: "Axelar USDC",
      STATOM: "Staked ATOM",
      rSWTH: "Reward SWTH",
      STLUNA: "Staked Luna",
      LSI: "Liquid Staking Index",
      OKB: "OKB Token",
      OKT: "OKExChain Token",
      USC: "USD Coin",
      wstETH: "Wrapped Staked ETH",
      YieldUSD: "Yield USD",
      ZIL: "Zilliqa",
    };

    return nameMap[symbol] || symbol;
  }

  // Generate random balance for simulation
  generateRandomBalance() {
    return (Math.random() * 1000).toFixed(4);
  }

  // Setup all event listeners
  setupEventListeners() {
    // Token selectors
    document
      .getElementById("fromTokenSelector")
      .addEventListener("click", () => {
        this.openTokenModal("from");
      });

    document.getElementById("toTokenSelector").addEventListener("click", () => {
      this.openTokenModal("to");
    });

    // Amount input
    document.getElementById("fromAmount").addEventListener("input", (e) => {
      this.calculateToAmount(e.target.value);
    });

    // MAX button
    document.getElementById("maxButton").addEventListener("click", () => {
      this.setMaxAmount();
    });

    // Swap arrow
    document.getElementById("swapArrow").addEventListener("click", () => {
      this.swapTokens();
    });

    // Form submission
    document.getElementById("swapForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.executeSwap();
    });

    // Modal controls
    document.getElementById("closeModal").addEventListener("click", () => {
      this.closeTokenModal();
    });

    document.getElementById("tokenModal").addEventListener("click", (e) => {
      if (e.target.id === "tokenModal") {
        this.closeTokenModal();
      }
    });

    // Token search
    document.getElementById("tokenSearch").addEventListener("input", (e) => {
      this.filterTokens(e.target.value);
    });

    // Success modal
    document.getElementById("closeSuccess").addEventListener("click", () => {
      this.closeSuccessModal();
    });

    // Transaction details
    document.getElementById("closeDetails").addEventListener("click", () => {
      document.getElementById("transactionDetails").style.display = "none";
    });
  }

  // Populate popular tokens
  populatePopularTokens() {
    const popularSymbols = ["ETH", "WBTC", "USDC", "USDT", "ATOM", "OSMO"];
    const popularContainer = document.getElementById("popularTokens");

    popularSymbols.forEach((symbol) => {
      const token = this.tokens.find((t) => t.symbol === symbol);
      if (token) {
        const tokenElement = this.createPopularTokenElement(token);
        popularContainer.appendChild(tokenElement);
      }
    });
  }

  // Create popular token element
  createPopularTokenElement(token) {
    const element = document.createElement("div");
    element.className = "popular-token";
    element.innerHTML = `
      <img src="${token.icon}" alt="${token.symbol}" onerror="this.style.display='none'">
      <span>${token.symbol}</span>
    `;

    element.addEventListener("click", () => {
      this.selectToken(token);
    });

    return element;
  }

  // Open token selection modal
  openTokenModal(selector) {
    this.currentSelector = selector;
    document.getElementById("tokenModal").style.display = "flex";
    document.getElementById("tokenSearch").value = "";
    this.renderTokenList(this.tokens);
  }

  // Close token modal
  closeTokenModal() {
    document.getElementById("tokenModal").style.display = "none";
    this.currentSelector = null;
  }

  // Filter tokens based on search
  filterTokens(query) {
    const filtered = this.tokens.filter(
      (token) =>
        token.symbol.toLowerCase().includes(query.toLowerCase()) ||
        token.name.toLowerCase().includes(query.toLowerCase())
    );
    this.renderTokenList(filtered);
  }

  // Render token list in modal
  renderTokenList(tokens) {
    const container = document.getElementById("tokenList");
    container.innerHTML = "";

    tokens.forEach((token) => {
      const element = this.createTokenListItem(token);
      container.appendChild(element);
    });
  }

  // Create token list item
  createTokenListItem(token) {
    const element = document.createElement("div");
    element.className = "token-item";
    element.innerHTML = `
      <img src="${token.icon}" alt="${
      token.symbol
    }" onerror="this.style.display='none'">
      <div class="token-item-info">
        <div class="token-item-symbol">${token.symbol}</div>
        <div class="token-item-name">${token.name}</div>
      </div>
      <div class="token-item-price">$${token.price.toFixed(4)}</div>
    `;

    element.addEventListener("click", () => {
      this.selectToken(token);
    });

    return element;
  }

  // Select a token
  selectToken(token) {
    if (this.currentSelector === "from") {
      this.selectedFromToken = token;
      this.updateTokenDisplay("from", token);
    } else if (this.currentSelector === "to") {
      this.selectedToToken = token;
      this.updateTokenDisplay("to", token);
    }

    this.closeTokenModal();
    this.updateSwapButton();
    this.calculateToAmount(document.getElementById("fromAmount").value);
  }

  // Update token display in form
  updateTokenDisplay(type, token) {
    const prefix = type === "from" ? "from" : "to";
    const iconContainer = document.getElementById(`${prefix}TokenIcon`);

    // Replace placeholder with actual image
    iconContainer.innerHTML = `<img class="token-icon" src="${token.icon}" alt="${token.symbol}" />`;

    // Get the newly created img element
    const imgElement = iconContainer.querySelector(".token-icon");

    // Handle icon loading
    imgElement.onerror = function () {
      // If icon fails to load, show placeholder with token symbol
      iconContainer.innerHTML = `<div class="token-icon-placeholder">
        <span style="font-size: 10px; font-weight: 600;">${token.symbol.substring(
          0,
          3
        )}</span>
      </div>`;
    };

    imgElement.onload = function () {
      this.style.display = "block";
    };

    // Update text content
    document.getElementById(`${prefix}TokenSymbol`).textContent = token.symbol;
    document.getElementById(`${prefix}TokenName`).textContent = token.name;
    document.getElementById(
      `${prefix}Balance`
    ).textContent = `Balance: ${token.balance}`;
  }

  // Calculate output amount
  calculateToAmount(fromAmount) {
    if (
      !this.selectedFromToken ||
      !this.selectedToToken ||
      !fromAmount ||
      fromAmount <= 0
    ) {
      document.getElementById("toAmount").value = "";
      document.getElementById("fromUsdValue").textContent = "$0.00";
      document.getElementById("toUsdValue").textContent = "$0.00";
      document.getElementById("exchangeInfo").style.display = "none";
      return;
    }

    const fromPrice = this.selectedFromToken.price;
    const toPrice = this.selectedToToken.price;
    const exchangeRate = fromPrice / toPrice;
    const toAmount = (parseFloat(fromAmount) * exchangeRate).toFixed(6);

    // Update UI
    document.getElementById("toAmount").value = toAmount;
    document.getElementById("fromUsdValue").textContent = `$${(
      fromAmount * fromPrice
    ).toFixed(2)}`;
    document.getElementById("toUsdValue").textContent = `$${(
      toAmount * toPrice
    ).toFixed(2)}`;

    // Show exchange info
    document.getElementById("exchangeRate").textContent = `1 ${
      this.selectedFromToken.symbol
    } = ${exchangeRate.toFixed(6)} ${this.selectedToToken.symbol}`;
    document.getElementById("exchangeInfo").style.display = "block";

    // Update transaction details
    this.updateTransactionDetails(toAmount);
  }

  // Update transaction details
  updateTransactionDetails(toAmount) {
    const slippage = 0.005; // 0.5% slippage
    const minimumReceived = (toAmount * (1 - slippage)).toFixed(6);

    document.getElementById(
      "minimumReceived"
    ).textContent = `${minimumReceived} ${this.selectedToToken.symbol}`;
    document.getElementById(
      "swapRoute"
    ).textContent = `${this.selectedFromToken.symbol} → ${this.selectedToToken.symbol}`;
  }

  // Set maximum amount
  setMaxAmount() {
    if (this.selectedFromToken) {
      const maxAmount = this.selectedFromToken.balance;
      document.getElementById("fromAmount").value = maxAmount;
      this.calculateToAmount(maxAmount);
    }
  }

  // Swap from and to tokens
  swapTokens() {
    if (this.selectedFromToken && this.selectedToToken) {
      const tempToken = this.selectedFromToken;
      this.selectedFromToken = this.selectedToToken;
      this.selectedToToken = tempToken;

      this.updateTokenDisplay("from", this.selectedFromToken);
      this.updateTokenDisplay("to", this.selectedToToken);

      // Recalculate amounts
      const fromAmount = document.getElementById("fromAmount").value;
      this.calculateToAmount(fromAmount);
    }
  }

  // Update swap button state
  updateSwapButton() {
    const button = document.getElementById("swapButton");
    const buttonText = button.querySelector(".button-text");

    if (!this.selectedFromToken || !this.selectedToToken) {
      button.disabled = true;
      buttonText.textContent = "Select tokens to swap";
    } else if (this.selectedFromToken.symbol === this.selectedToToken.symbol) {
      button.disabled = true;
      buttonText.textContent = "Select different tokens";
    } else {
      button.disabled = false;
      buttonText.textContent = "Swap Tokens";
    }
  }

  // Execute swap transaction
  async executeSwap() {
    if (this.isLoading) return;

    const fromAmount = document.getElementById("fromAmount").value;
    const toAmount = document.getElementById("toAmount").value;

    if (!fromAmount || fromAmount <= 0) {
      this.showError("Please enter a valid amount");
      return;
    }

    if (parseFloat(fromAmount) > parseFloat(this.selectedFromToken.balance)) {
      this.showError("Insufficient balance");
      return;
    }

    this.isLoading = true;
    this.showLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) =>
        setTimeout(resolve, 2000 + Math.random() * 2000)
      );

      // Simulate random success/failure (90% success rate)
      if (Math.random() < 0.9) {
        this.showSuccessModal();
        this.resetForm();
      } else {
        throw new Error("Transaction failed due to network congestion");
      }
    } catch (error) {
      this.showError(error.message);
    } finally {
      this.isLoading = false;
      this.showLoading(false);
    }
  }

  // Show loading state
  showLoading(show) {
    const button = document.getElementById("swapButton");
    const buttonText = button.querySelector(".button-text");
    const spinner = button.querySelector(".loading-spinner");

    if (show) {
      button.disabled = true;
      buttonText.style.opacity = "0";
      spinner.style.display = "block";
    } else {
      button.disabled = false;
      buttonText.style.opacity = "1";
      spinner.style.display = "none";
    }
  }

  // Show error message
  showError(message) {
    const errorElement = document.getElementById("errorMessage");
    const errorText = document.getElementById("errorText");

    errorText.textContent = message;
    errorElement.style.display = "flex";

    // Auto-hide after 5 seconds
    setTimeout(() => {
      errorElement.style.display = "none";
    }, 5000);
  }

  // Show success modal
  showSuccessModal() {
    const txHash = this.generateTxHash();
    document.getElementById("txHash").textContent = txHash;
    document.getElementById("successModal").style.display = "flex";
  }

  // Close success modal
  closeSuccessModal() {
    document.getElementById("successModal").style.display = "none";
  }

  // Generate fake transaction hash
  generateTxHash() {
    const chars = "0123456789abcdef";
    let hash = "0x";
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash.substring(0, 10) + "..." + hash.substring(hash.length - 8);
  }

  // Reset token display to placeholder
  resetTokenDisplay(type) {
    const prefix = type === "from" ? "from" : "to";
    const iconContainer = document.getElementById(`${prefix}TokenIcon`);

    // Reset to placeholder
    iconContainer.innerHTML = '<i class="fas fa-coins"></i>';
    iconContainer.className = "token-icon-placeholder";

    document.getElementById(`${prefix}TokenSymbol`).textContent =
      "Select Token";
    document.getElementById(`${prefix}TokenName`).textContent = "";
    document.getElementById(`${prefix}Balance`).textContent = "Balance: --";
  }

  // Reset form after successful swap
  resetForm() {
    document.getElementById("fromAmount").value = "";
    document.getElementById("toAmount").value = "";
    document.getElementById("fromUsdValue").textContent = "$0.00";
    document.getElementById("toUsdValue").textContent = "$0.00";
    document.getElementById("exchangeInfo").style.display = "none";
    document.getElementById("errorMessage").style.display = "none";

    // Update balances (simulate balance change)
    if (this.selectedFromToken && this.selectedToToken) {
      this.selectedFromToken.balance = (
        parseFloat(this.selectedFromToken.balance) * 0.9
      ).toFixed(4);
      this.selectedToToken.balance = (
        parseFloat(this.selectedToToken.balance) * 1.1
      ).toFixed(4);

      this.updateTokenDisplay("from", this.selectedFromToken);
      this.updateTokenDisplay("to", this.selectedToToken);
    }
  }

  // Simulate price updates for realistic market behavior
  simulatePriceUpdates() {
    this.tokens.forEach((token) => {
      // Simulate price fluctuation (±2%)
      const fluctuation = (Math.random() - 0.5) * 0.04;
      const newPrice = token.price * (1 + fluctuation);
      token.price = Math.max(newPrice, 0.000001); // Prevent negative prices

      // Update prices object
      if (this.prices[token.symbol]) {
        this.prices[token.symbol].price = token.price;
      }
    });

    // Recalculate current swap if tokens are selected
    if (this.selectedFromToken && this.selectedToToken) {
      const fromAmount = document.getElementById("fromAmount").value;
      if (fromAmount) {
        this.calculateToAmount(fromAmount);
      }
    }

    console.log("Price update simulation completed");
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.currencySwap = new CurrencySwapApp();
});

// Add some utility functions for better UX
document.addEventListener("keydown", (e) => {
  // Close modals with Escape key
  if (e.key === "Escape") {
    const tokenModal = document.getElementById("tokenModal");
    const successModal = document.getElementById("successModal");

    if (tokenModal.style.display === "flex") {
      tokenModal.style.display = "none";
    }
    if (successModal.style.display === "flex") {
      successModal.style.display = "none";
    }
  }
});

// Add loading animation for better perceived performance
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.3s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Add price update simulation (every 30 seconds)
setInterval(() => {
  if (window.currencySwap && window.currencySwap.tokens.length > 0) {
    window.currencySwap.simulatePriceUpdates();
  }
}, 30000);

// Add keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K to open token search
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    const modal = document.getElementById("tokenModal");
    if (modal.style.display !== "flex") {
      window.currencySwap?.openTokenModal("from");
    }
  }

  // Enter to execute swap when form is valid
  if (e.key === "Enter" && !e.shiftKey) {
    const swapButton = document.getElementById("swapButton");
    if (!swapButton.disabled && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      swapButton.click();
    }
  }
});

// Add connection status indicator
class ConnectionStatus {
  constructor() {
    this.isOnline = navigator.onLine;
    this.setupListeners();
    this.updateStatus();
  }

  setupListeners() {
    window.addEventListener("online", () => {
      this.isOnline = true;
      this.updateStatus();
    });

    window.addEventListener("offline", () => {
      this.isOnline = false;
      this.updateStatus();
    });
  }

  updateStatus() {
    const networkDot = document.querySelector(".network-dot");
    const networkText = document.querySelector(".network-indicator span");

    if (this.isOnline) {
      networkDot.style.background = "#4ade80";
      networkText.textContent = "Mainnet";
    } else {
      networkDot.style.background = "#ef4444";
      networkText.textContent = "Offline";
    }
  }
}

// Initialize connection status
new ConnectionStatus();
