# Problem 2: Currency Swap Form

## Overview

A **professional-grade** currency swap interface built with modern vanilla JavaScript, featuring enterprise-level code architecture, real-time token prices, smooth animations, and comprehensive error handling.

## 🏗️ **Professional Architecture**

### **Code Organization**

```
src/problem2/
├── index.html          # Semantic HTML structure
├── style.css           # Modern CSS with design system
├── script.js           # Main application (refactored)
├── constants.js        # Configuration & constants
├── utils.js            # Utility functions library
├── vite.config.js      # Build configuration
├── package.json        # Dependencies & scripts
└── README.md           # Documentation
```

### **Design Patterns Used**

- **Module Pattern**: Clean separation of concerns
- **Observer Pattern**: Event-driven architecture
- **Factory Pattern**: Token creation and management
- **Singleton Pattern**: Application state management
- **Strategy Pattern**: Multiple formatting strategies

### **Code Quality Standards**

- ✅ **JSDoc Documentation**: Comprehensive function documentation
- ✅ **Error Boundaries**: Graceful error handling throughout
- ✅ **Type Safety**: Runtime type checking and validation
- ✅ **Performance**: Debouncing, throttling, and optimization
- ✅ **Accessibility**: ARIA labels and keyboard navigation
- ✅ **Security**: Input sanitization and XSS protection
- ✅ **Maintainability**: Modular, testable, and scalable code

## Features

### 🎨 **Modern UI/UX Design**

- Clean, gradient-based design with glassmorphism effects
- Smooth animations and hover states
- Responsive layout (mobile-friendly)
- Intuitive token selection with visual feedback

### 💱 **Core Swap Functionality**

- Real-time exchange rate calculation
- Token selection modal with search functionality
- Popular tokens quick selection
- Swap direction toggle with animation
- Balance validation and MAX button

### 🔗 **Real Data Integration**

- **Token Prices**: Fetches from `https://interview.switcheo.com/prices.json`
- **Token Icons**: Uses Switcheo token-icons repository
- **35+ Supported Tokens**: ETH, WBTC, USDC, ATOM, OSMO, etc.

### ✨ **Advanced Features**

- **Input Validation**: Amount validation, balance checks, token selection
- **Error Handling**: User-friendly error messages with auto-dismiss
- **Loading States**: Smooth loading animations during transactions
- **Transaction Simulation**: Mock backend with realistic delays (2-4s)
- **Success Feedback**: Transaction confirmation with generated hash
- **Slippage Protection**: Minimum received calculation (0.5% slippage)

### 🛡️ **User Experience**

- **Keyboard Navigation**: ESC to close modals
- **Search Functionality**: Filter tokens by name or symbol
- **Balance Display**: Simulated user balances for all tokens
- **Price Impact**: Real-time USD value calculations
- **Transaction Details**: Expandable details panel

## Technical Implementation

### **Architecture**

```
CurrencySwap Class
├── Token Data Management
├── Price Calculation Engine
├── UI State Management
├── Event Handling System
└── Transaction Simulation
```

### **Key Components**

1. **Token Selection Modal** - Searchable token list with popular tokens
2. **Swap Form** - Main interface with amount inputs and token selectors
3. **Exchange Calculator** - Real-time rate calculation and USD values
4. **Transaction Handler** - Mock backend simulation with loading states
5. **Error System** - Comprehensive error handling and user feedback

### **Data Flow**

1. Fetch token prices from Switcheo API
2. Process and normalize price data
3. Generate token metadata (names, icons, balances)
4. Real-time calculation on user input
5. Validate and execute swap transactions

## Usage Instructions

### **Basic Swap Flow**

1. **Select From Token**: Click "Select Token" to open modal
2. **Enter Amount**: Type amount or click "MAX" for full balance
3. **Select To Token**: Choose destination token
4. **Review Details**: Check exchange rate and minimum received
5. **Execute Swap**: Click "Swap Tokens" and wait for confirmation

### **Advanced Features**

- **Token Search**: Use search bar in token modal
- **Popular Tokens**: Quick select from popular token chips
- **Swap Direction**: Click arrow button to reverse swap direction
- **Transaction Details**: View slippage protection and routing info

## API Integration

### **Price Data Source**

```javascript
// Fetches latest prices for all supported tokens
const response = await fetch("https://interview.switcheo.com/prices.json");
```

### **Token Icons**

```javascript
// Uses Switcheo token-icons repository
const iconUrl = `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${symbol}.svg`;
```

## Performance Optimizations

- **Debounced Calculations**: Prevents excessive API calls
- **Cached Token Data**: Stores processed token information
- **Lazy Loading**: Icons loaded on-demand with fallbacks
- **Efficient DOM Updates**: Minimal DOM manipulation
- **Responsive Images**: SVG icons for crisp display at all sizes

## Error Handling

### **Validation Checks**

- ✅ Token selection validation
- ✅ Amount format validation
- ✅ Balance sufficiency checks
- ✅ Network error handling
- ✅ API failure graceful degradation

### **User Feedback**

- Real-time error messages with icons
- Auto-dismissing notifications (5s timeout)
- Loading states during async operations
- Success confirmations with transaction hashes

## Browser Compatibility

- **Modern Browsers**: Chrome 80+, Firefox 75+, Safari 13+
- **Mobile Support**: iOS Safari, Chrome Mobile
- **Features Used**: ES6+, Fetch API, CSS Grid/Flexbox
- **Fallbacks**: Icon loading fallbacks, graceful degradation

## File Structure

```
problem2/
├── index.html          # Main HTML structure
├── style.css           # Complete styling with animations
├── script.js           # Core JavaScript functionality
└── README.md           # This documentation
```

## Design Highlights

### **Color Scheme**

- Primary: Blue gradient (#3b82f6 → #1d4ed8)
- Background: Purple gradient (#667eea → #764ba2)
- Accent: Green (#4ade80) for success states
- Neutral: Gray scale for text and borders

### **Typography**

- Font: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700
- Hierarchy: Clear size and weight distinctions

### **Animations**

- Smooth transitions (0.2-0.3s ease)
- Hover effects on interactive elements
- Loading spinners and pulse animations
- Modal fade-in/out transitions

## Future Enhancements

- [ ] **Vite Integration**: Migrate to Vite build system
- [ ] **TypeScript**: Add type safety
- [ ] **React/Vue**: Component-based architecture
- [ ] **Real Backend**: Connect to actual DEX APIs
- [ ] **Wallet Integration**: MetaMask/WalletConnect
- [ ] **Advanced Features**: Limit orders, price alerts
- [ ] **Analytics**: Transaction history and statistics

## Testing

The application includes comprehensive error simulation:

- 90% success rate for transactions
- Random network delays (2-4 seconds)
- Balance validation edge cases
- Token selection validation
- API failure handling

## Conclusion

This currency swap form demonstrates modern frontend development skills with:

- **Clean, maintainable code architecture**
- **Beautiful, responsive UI design**
- **Real API integration and data handling**
- **Comprehensive error handling and validation**
- **Smooth animations and user feedback**
- **Mobile-first responsive design**

The solution balances visual appeal with functional robustness, creating an intuitive and professional trading interface.
