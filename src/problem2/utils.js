/**
 * @fileoverview Utility Functions
 * @description Common utility functions for the Currency Swap Application
 * @author 99Tech Candidate
 */

/**
 * Utility functions for common operations
 */
export const Utils = {
  /**
   * Debounce function to limit function calls
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in milliseconds
   * @returns {Function} Debounced function
   */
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

  /**
   * Throttle function to limit function calls
   * @param {Function} func - Function to throttle
   * @param {number} limit - Time limit in milliseconds
   * @returns {Function} Throttled function
   */
  throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  /**
   * Format number as currency
   * @param {number} amount - Amount to format
   * @param {number} decimals - Number of decimal places
   * @returns {string} Formatted currency string
   */
  formatCurrency(amount, decimals = 2) {
    if (typeof amount !== "number" || isNaN(amount)) {
      return "$0.00";
    }

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  },

  /**
   * Format number with appropriate decimal places
   * @param {number} num - Number to format
   * @param {number} maxDecimals - Maximum decimal places
   * @returns {string} Formatted number string
   */
  formatNumber(num, maxDecimals = 6) {
    if (typeof num !== "number" || isNaN(num)) {
      return "0";
    }

    if (num === 0) return "0";
    if (num < 0.000001) return num.toExponential(2);

    // Remove trailing zeros
    return parseFloat(num.toFixed(maxDecimals)).toString();
  },

  /**
   * Format large numbers with K, M, B suffixes
   * @param {number} num - Number to format
   * @param {number} decimals - Decimal places
   * @returns {string} Formatted number with suffix
   */
  formatLargeNumber(num, decimals = 1) {
    if (typeof num !== "number" || isNaN(num)) {
      return "0";
    }

    const suffixes = ["", "K", "M", "B", "T"];
    const tier = (Math.log10(Math.abs(num)) / 3) | 0;

    if (tier === 0) return num.toString();

    const suffix = suffixes[tier];
    const scale = Math.pow(10, tier * 3);
    const scaled = num / scale;

    return scaled.toFixed(decimals) + suffix;
  },

  /**
   * Generate random balance for simulation
   * @param {number} min - Minimum balance
   * @param {number} max - Maximum balance
   * @returns {string} Random balance as string
   */
  generateRandomBalance(min = 0, max = 1000) {
    const balance = Math.random() * (max - min) + min;
    return balance.toFixed(4);
  },

  /**
   * Generate fake transaction hash
   * @returns {string} Fake transaction hash
   */
  generateTxHash() {
    const chars = "0123456789abcdef";
    let hash = "0x";

    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }

    return hash.substring(0, 10) + "..." + hash.substring(hash.length - 8);
  },

  /**
   * Create delay promise for async operations
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise} Promise that resolves after delay
   */
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  /**
   * Validate if value is a valid number
   * @param {any} value - Value to validate
   * @returns {boolean} Whether value is a valid number
   */
  isValidNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value) && value > 0;
  },

  /**
   * Safely parse float with fallback
   * @param {any} value - Value to parse
   * @param {number} fallback - Fallback value
   * @returns {number} Parsed number or fallback
   */
  safeParseFloat(value, fallback = 0) {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? fallback : parsed;
  },

  /**
   * Clamp number between min and max values
   * @param {number} num - Number to clamp
   * @param {number} min - Minimum value
   * @param {number} max - Maximum value
   * @returns {number} Clamped number
   */
  clamp(num, min, max) {
    return Math.min(Math.max(num, min), max);
  },

  /**
   * Calculate percentage change between two values
   * @param {number} oldValue - Old value
   * @param {number} newValue - New value
   * @returns {number} Percentage change
   */
  calculatePercentageChange(oldValue, newValue) {
    if (oldValue === 0) return 0;
    return ((newValue - oldValue) / oldValue) * 100;
  },

  /**
   * Deep clone an object
   * @param {any} obj - Object to clone
   * @returns {any} Cloned object
   */
  deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }

    if (obj instanceof Date) {
      return new Date(obj.getTime());
    }

    if (obj instanceof Array) {
      return obj.map((item) => this.deepClone(item));
    }

    if (typeof obj === "object") {
      const cloned = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          cloned[key] = this.deepClone(obj[key]);
        }
      }
      return cloned;
    }
  },

  /**
   * Get element by ID with error handling
   * @param {string} id - Element ID
   * @returns {HTMLElement|null} Element or null
   */
  getElementById(id) {
    const element = document.getElementById(id);
    if (!element) {
      console.warn(`Element with ID '${id}' not found`);
    }
    return element;
  },

  /**
   * Safely set element content
   * @param {string} id - Element ID
   * @param {string} content - Content to set
   * @param {string} property - Property to set (textContent, innerHTML, value)
   */
  setElementContent(id, content, property = "textContent") {
    const element = this.getElementById(id);
    if (element) {
      element[property] = content;
    }
  },

  /**
   * Safely get element content
   * @param {string} id - Element ID
   * @param {string} property - Property to get
   * @returns {string} Element content or empty string
   */
  getElementContent(id, property = "textContent") {
    const element = this.getElementById(id);
    return element ? element[property] : "";
  },

  /**
   * Add event listener with error handling
   * @param {string} id - Element ID
   * @param {string} event - Event type
   * @param {Function} handler - Event handler
   * @param {Object} options - Event listener options
   */
  addEventListener(id, event, handler, options = {}) {
    const element = this.getElementById(id);
    if (element) {
      element.addEventListener(event, handler, options);
    }
  },

  /**
   * Format time duration in human readable format
   * @param {number} seconds - Duration in seconds
   * @returns {string} Formatted duration
   */
  formatDuration(seconds) {
    if (seconds < 60) {
      return `${Math.round(seconds)}s`;
    } else if (seconds < 3600) {
      return `${Math.round(seconds / 60)}m`;
    } else {
      return `${Math.round(seconds / 3600)}h`;
    }
  },

  /**
   * Check if device is mobile
   * @returns {boolean} Whether device is mobile
   */
  isMobile() {
    return window.innerWidth <= 768;
  },

  /**
   * Check if user prefers reduced motion
   * @returns {boolean} Whether user prefers reduced motion
   */
  prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  /**
   * Log with timestamp and level
   * @param {string} level - Log level (info, warn, error)
   * @param {string} message - Log message
   * @param {any} data - Additional data
   */
  log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${level.toUpperCase()}: ${message}`;

    if (data) {
      console[level](logMessage, data);
    } else {
      console[level](logMessage);
    }
  },
};
