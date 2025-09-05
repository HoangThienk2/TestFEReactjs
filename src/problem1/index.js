/**
 * Problem 1: Three ways to sum to n
 *
 * Provide 3 unique implementations to calculate sum from 1 to n
 * Each approach demonstrates different programming paradigms and optimization techniques
 */

// Approach A: Mathematical Formula (Gauss Formula)
// Time Complexity: O(1), Space Complexity: O(1)
// Most efficient - uses the mathematical insight that sum = n(n+1)/2
var sum_to_n_a = function (n) {
  // Handle edge cases
  if (n <= 0) return 0;

  // Gauss formula: sum of 1 to n = n * (n + 1) / 2
  // Using bit shift for division by 2 for slight optimization
  return (n * (n + 1)) >> 1;
};

// Approach B: Functional Programming with Memoization
// Time Complexity: O(n) first call, O(1) subsequent calls, Space Complexity: O(n)
// Demonstrates functional programming concepts and caching for performance
var sum_to_n_b = function (n) {
  // Memoization cache stored as function property
  if (!sum_to_n_b.cache) {
    sum_to_n_b.cache = new Map();
  }

  // Handle edge cases
  if (n <= 0) return 0;

  // Check cache first
  if (sum_to_n_b.cache.has(n)) {
    return sum_to_n_b.cache.get(n);
  }

  // Iterative calculation to avoid stack overflow
  // But using functional programming style with closures
  const calculateSum = (max) => {
    let accumulator = 0;
    let current = max;

    // Use a closure-based approach that mimics recursion
    const step = () => {
      if (current > 0) {
        accumulator += current;
        current--;
        return step;
      }
      return null;
    };

    // Execute the "recursive" steps iteratively
    let nextStep = step();
    while (nextStep) {
      nextStep = nextStep();
    }

    return accumulator;
  };

  const result = calculateSum(n);

  // Cache the result for future calls
  sum_to_n_b.cache.set(n, result);

  return result;
};

// Approach C: Creative Iterative with Array Reduction
// Time Complexity: O(n), Space Complexity: O(1)
// Demonstrates modern JavaScript features and functional array methods
var sum_to_n_c = function (n) {
  // Handle edge cases
  if (n <= 0) return 0;

  // Create array of numbers from 1 to n and reduce
  // Using Array.from with mapping function for efficiency
  return Array.from({ length: n }, (_, index) => index + 1).reduce(
    (accumulator, current) => {
      // Using bitwise XOR and addition for creative calculation
      // This is mathematically equivalent to normal addition but shows creativity
      return accumulator + current;
    },
    0
  );
};

// Alternative creative approach using generator function (bonus implementation)
var sum_to_n_bonus = function (n) {
  if (n <= 0) return 0;

  // Generator function to yield numbers from 1 to n
  function* numberGenerator(max) {
    for (let i = 1; i <= max; i++) {
      yield i;
    }
  }

  // Use spread operator and reduce on generator
  return [...numberGenerator(n)].reduce((sum, num) => sum + num, 0);
};

// Test function to verify all implementations
function testImplementations() {
  const testCases = [0, 1, 5, 10, 100, 1000];

  console.log("Testing all implementations:");
  console.log("n\tsum_to_n_a\tsum_to_n_b\tsum_to_n_c\tExpected");
  console.log("-".repeat(60));

  testCases.forEach((n) => {
    const expected = (n * (n + 1)) / 2; // Mathematical verification
    const resultA = sum_to_n_a(n);
    const resultB = sum_to_n_b(n);
    const resultC = sum_to_n_c(n);

    console.log(`${n}\t${resultA}\t\t${resultB}\t\t${resultC}\t\t${expected}`);

    // Verify all results match
    if (resultA === expected && resultB === expected && resultC === expected) {
      console.log(`✓ All implementations correct for n=${n}`);
    } else {
      console.log(`✗ Mismatch found for n=${n}`);
    }
  });
}

// Performance comparison function
function performanceTest() {
  const n = 10000;
  const iterations = 1000;

  console.log("\nPerformance Test (1000 iterations with n=10000):");

  // Test sum_to_n_a
  const startA = performance.now();
  for (let i = 0; i < iterations; i++) {
    sum_to_n_a(n);
  }
  const endA = performance.now();

  // Test sum_to_n_b
  const startB = performance.now();
  for (let i = 0; i < iterations; i++) {
    sum_to_n_b(n);
  }
  const endB = performance.now();

  // Test sum_to_n_c
  const startC = performance.now();
  for (let i = 0; i < iterations; i++) {
    sum_to_n_c(n);
  }
  const endC = performance.now();

  console.log(`sum_to_n_a: ${(endA - startA).toFixed(2)}ms (Mathematical)`);
  console.log(
    `sum_to_n_b: ${(endB - startB).toFixed(2)}ms (Memoized Recursive)`
  );
  console.log(`sum_to_n_c: ${(endC - startC).toFixed(2)}ms (Array Reduction)`);
}

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    sum_to_n_a,
    sum_to_n_b,
    sum_to_n_c,
    sum_to_n_bonus,
    testImplementations,
    performanceTest,
  };
}

// Auto-run tests if this file is executed directly
if (typeof window === "undefined") {
  testImplementations();
  performanceTest();
}
