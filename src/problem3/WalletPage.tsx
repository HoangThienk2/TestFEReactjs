/**
 * @fileoverview Refactored WalletPage Component
 * @description Clean, performant, and type-safe wallet balance display
 * @author 99Tech Candidate
 */

import React, { useMemo } from "react";
import { BoxProps } from "@mui/material";

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Supported blockchain networks with strict typing
 */
type Blockchain = "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo";

/**
 * Raw wallet balance from API
 */
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}

/**
 * Processed wallet balance with computed fields
 */
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
  usdValue: number;
  priority: number;
}

/**
 * Component props extending Material-UI BoxProps
 */
interface WalletPageProps extends BoxProps {
  showEmptyBalances?: boolean;
  sortOrder?: "asc" | "desc";
}

/**
 * Hook return types (assuming these exist)
 */
interface UseWalletBalancesReturn {
  data: WalletBalance[];
  loading: boolean;
  error: Error | null;
}

interface UsePricesReturn {
  data: Record<string, number>;
  loading: boolean;
  error: Error | null;
}

// ============================================================================
// CONSTANTS & UTILITIES
// ============================================================================

/**
 * Blockchain priority mapping for sorting
 * Higher values = higher priority
 */
const BLOCKCHAIN_PRIORITIES: Record<Blockchain, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
} as const;

/**
 * Default priority for unknown blockchains
 */
const DEFAULT_PRIORITY = -99;

/**
 * Get priority score for a blockchain
 * @param blockchain - Blockchain identifier
 * @returns Priority score (higher = more important)
 */
const getPriority = (blockchain: Blockchain): number => {
  return BLOCKCHAIN_PRIORITIES[blockchain] ?? DEFAULT_PRIORITY;
};

/**
 * Format balance amount with appropriate decimal places
 * @param amount - Raw balance amount
 * @returns Formatted string representation
 */
const formatBalance = (amount: number): string => {
  if (amount === 0) return "0";
  if (amount < 0.01) return amount.toExponential(2);
  if (amount < 1) return amount.toFixed(4);
  if (amount < 1000) return amount.toFixed(2);
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

/**
 * Calculate USD value safely
 * @param amount - Token amount
 * @param price - USD price per token
 * @returns USD value or 0 if price unavailable
 */
const calculateUsdValue = (
  amount: number,
  price: number | undefined
): number => {
  return (price || 0) * amount;
};

/**
 * Generate stable key for React rendering
 * @param balance - Wallet balance object
 * @returns Unique stable key
 */
const generateBalanceKey = (balance: WalletBalance): string => {
  return `${balance.currency}-${balance.blockchain}`;
};

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * WalletPage Component - Displays sorted and filtered wallet balances
 *
 * Features:
 * - Type-safe blockchain handling
 * - Efficient sorting and filtering
 * - Proper error and loading states
 * - Accessibility support
 * - Performance optimized with memoization
 */
const WalletPage: React.FC<WalletPageProps> = ({
  showEmptyBalances = false,
  sortOrder = "desc",
  ...rest
}) => {
  // ============================================================================
  // HOOKS & DATA FETCHING
  // ============================================================================

  const {
    data: balances = [],
    loading: balancesLoading,
    error: balancesError,
  } = useWalletBalances() as UseWalletBalancesReturn;

  const {
    data: prices = {},
    loading: pricesLoading,
    error: pricesError,
  } = usePrices() as UsePricesReturn;

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================

  /**
   * Process balances: filter, sort, and format in a single pass
   * Memoized for performance optimization
   */
  const processedBalances = useMemo((): FormattedWalletBalance[] => {
    if (!balances.length) return [];

    return (
      balances
        // Filter out invalid balances
        .filter((balance: WalletBalance) => {
          const priority = getPriority(balance.blockchain);

          // Always filter out unknown blockchains
          if (priority <= DEFAULT_PRIORITY) return false;

          // Filter empty balances unless explicitly requested
          if (!showEmptyBalances && balance.amount <= 0) return false;

          return true;
        })
        // Sort by priority (and amount as secondary sort)
        .sort((lhs: WalletBalance, rhs: WalletBalance) => {
          const leftPriority = getPriority(lhs.blockchain);
          const rightPriority = getPriority(rhs.blockchain);

          // Primary sort: by priority
          if (leftPriority !== rightPriority) {
            return sortOrder === "desc"
              ? rightPriority - leftPriority
              : leftPriority - rightPriority;
          }

          // Secondary sort: by amount (descending)
          return rhs.amount - lhs.amount;
        })
        // Transform to formatted balances
        .map((balance: WalletBalance): FormattedWalletBalance => {
          const priority = getPriority(balance.blockchain);
          const usdValue = calculateUsdValue(
            balance.amount,
            prices[balance.currency]
          );

          return {
            ...balance,
            priority,
            formatted: formatBalance(balance.amount),
            usdValue,
          };
        })
    );
  }, [balances, prices, showEmptyBalances, sortOrder]);

  /**
   * Render wallet rows with memoization
   */
  const walletRows = useMemo(() => {
    return processedBalances.map((balance: FormattedWalletBalance) => (
      <WalletRow
        key={generateBalanceKey(balance)}
        className="wallet-row"
        currency={balance.currency}
        blockchain={balance.blockchain}
        amount={balance.amount}
        formattedAmount={balance.formatted}
        usdValue={balance.usdValue}
        priority={balance.priority}
      />
    ));
  }, [processedBalances]);

  // ============================================================================
  // RENDER STATES
  // ============================================================================

  /**
   * Loading state
   */
  if (balancesLoading || pricesLoading) {
    return (
      <div {...rest} role="status" aria-label="Loading wallet balances">
        <WalletSkeleton />
      </div>
    );
  }

  /**
   * Error state
   */
  if (balancesError || pricesError) {
    const error = balancesError || pricesError;
    return (
      <div {...rest} role="alert" aria-label="Error loading wallet data">
        <WalletError error={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  /**
   * Empty state
   */
  if (processedBalances.length === 0) {
    return (
      <div {...rest} role="main" aria-label="Empty wallet">
        <EmptyWallet
          message={
            showEmptyBalances
              ? "No balances found"
              : "No positive balances found"
          }
        />
      </div>
    );
  }

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div
      {...rest}
      role="main"
      aria-label={`Wallet balances (${processedBalances.length} items)`}
      className="wallet-page"
    >
      <div className="wallet-header">
        <h2>Wallet Balances</h2>
        <div className="wallet-stats">
          <span>Total Assets: {processedBalances.length}</span>
          <span>
            Total Value: $
            {processedBalances
              .reduce((sum, balance) => sum + balance.usdValue, 0)
              .toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <div className="wallet-list" role="list">
        {walletRows}
      </div>
    </div>
  );
};

// ============================================================================
// SUPPORTING COMPONENTS (Mock implementations)
// ============================================================================

/**
 * Loading skeleton component
 */
const WalletSkeleton: React.FC = () => (
  <div className="wallet-skeleton">
    {Array.from({ length: 5 }).map((_, index) => (
      <div key={index} className="skeleton-row">
        <div className="skeleton-icon" />
        <div className="skeleton-text" />
        <div className="skeleton-amount" />
      </div>
    ))}
  </div>
);

/**
 * Error display component
 */
interface WalletErrorProps {
  error: Error;
  onRetry?: () => void;
}

const WalletError: React.FC<WalletErrorProps> = ({ error, onRetry }) => (
  <div className="wallet-error">
    <h3>Failed to load wallet data</h3>
    <p>{error.message}</p>
    {onRetry && (
      <button onClick={onRetry} className="retry-button">
        Retry
      </button>
    )}
  </div>
);

/**
 * Empty state component
 */
interface EmptyWalletProps {
  message: string;
}

const EmptyWallet: React.FC<EmptyWalletProps> = ({ message }) => (
  <div className="empty-wallet">
    <h3>No Balances</h3>
    <p>{message}</p>
  </div>
);

/**
 * Individual wallet row component
 */
interface WalletRowProps {
  currency: string;
  blockchain: Blockchain;
  amount: number;
  formattedAmount: string;
  usdValue: number;
  priority: number;
  className?: string;
}

const WalletRow: React.FC<WalletRowProps> = ({
  currency,
  blockchain,
  amount,
  formattedAmount,
  usdValue,
  priority,
  className,
}) => (
  <div className={`wallet-row ${className || ""}`} role="listitem">
    <div className="currency-info">
      <span className="currency">{currency}</span>
      <span className="blockchain">{blockchain}</span>
    </div>
    <div className="amount-info">
      <span className="amount">{formattedAmount}</span>
      <span className="usd-value">${usdValue.toFixed(2)}</span>
    </div>
    <div className="priority-badge" data-priority={priority}>
      Priority: {priority}
    </div>
  </div>
);

// ============================================================================
// MOCK HOOKS (for demonstration)
// ============================================================================

/**
 * Mock hook for wallet balances
 */
const useWalletBalances = (): UseWalletBalancesReturn => {
  // Mock implementation - replace with actual hook
  return {
    data: [
      { currency: "ETH", amount: 1.5, blockchain: "Ethereum" },
      { currency: "OSMO", amount: 100, blockchain: "Osmosis" },
      { currency: "ARB", amount: 50, blockchain: "Arbitrum" },
    ],
    loading: false,
    error: null,
  };
};

/**
 * Mock hook for token prices
 */
const usePrices = (): UsePricesReturn => {
  // Mock implementation - replace with actual hook
  return {
    data: {
      ETH: 2000,
      OSMO: 0.5,
      ARB: 1.2,
    },
    loading: false,
    error: null,
  };
};

export default WalletPage;
export type {
  WalletPageProps,
  WalletBalance,
  FormattedWalletBalance,
  Blockchain,
};
