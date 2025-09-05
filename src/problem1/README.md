# Problem 1: Three Ways to Sum to n

## Overview

This solution provides three unique implementations to calculate the sum from 1 to n, each demonstrating different programming paradigms and optimization techniques.

## Implementations

### Approach A: Mathematical Formula (O(1))

```javascript
var sum_to_n_a = function (n) {
  if (n <= 0) return 0;
  return (n * (n + 1)) >> 1; // Gauss formula with bit shift optimization
};
```

- **Paradigm**: Mathematical optimization
- **Time Complexity**: O(1)
- **Space Complexity**: O(1)
- **Key Feature**: Uses Gauss formula with bit shift for division by 2

### Approach B: Functional Programming with Memoization (O(n)/O(1))

```javascript
var sum_to_n_b = function (n) {
  // Memoization cache + tail-recursive calculation
  // Caches results for performance on repeated calls
};
```

- **Paradigm**: Functional programming with caching
- **Time Complexity**: O(n) first call, O(1) subsequent calls
- **Space Complexity**: O(n) for cache
- **Key Feature**: Demonstrates memoization and tail call optimization pattern

### Approach C: Modern JavaScript Array Methods (O(n))

```javascript
var sum_to_n_c = function (n) {
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (acc, curr) => acc + curr,
    0
  );
};
```

- **Paradigm**: Functional array processing
- **Time Complexity**: O(n)
- **Space Complexity**: O(1) excluding temporary array
- **Key Feature**: Uses modern ES6+ features and functional programming

## Creative Elements

1. **Bit Manipulation**: Using `>> 1` instead of `/ 2` for slight performance gain
2. **Memoization**: Caching results to optimize repeated calls
3. **Generator Function**: Bonus implementation using ES6 generators
4. **Performance Testing**: Built-in benchmarking to compare approaches

## Usage

```javascript
// Run tests
testImplementations();

// Performance comparison
performanceTest();

// Individual usage
console.log(sum_to_n_a(5)); // 15
console.log(sum_to_n_b(5)); // 15 (cached after first call)
console.log(sum_to_n_c(5)); // 15
```

## Test Results

All implementations are verified to produce correct results for various test cases including edge cases (n ≤ 0).

## Performance Analysis

- **sum_to_n_a**: Fastest (constant time)
- **sum_to_n_b**: Fast after first call due to memoization
- **sum_to_n_c**: Slower but demonstrates modern JavaScript patterns
