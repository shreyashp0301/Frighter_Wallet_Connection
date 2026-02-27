# Stellar dApp - Freighter Wallet Integration

This project is a Stellar dApp with Freighter wallet integration.

## Features

- **Connect Wallet**: Click the "Connect Wallet" button in the header to connect your Freighter wallet
- **Display Account Info**: After connection, your public key and XLM balance are displayed
- **Backend Integration**: Uses Stellar SDK to interact with the Testnet network

## Project Structure

```
stellar_wc/
├── components/
│   ├── header.jsx         # Header component with connect wallet button
│   ├── header.css         # Header styling
│   └── freighter.jsx      # Freighter wallet backend functions
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Main application component
│   ├── App.css           # App styling
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Project dependencies
├── vite.config.js        # Vite configuration
└── public/               # Static assets
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## How It Works

### Header Component (`components/header.jsx`)

The header component includes:
- A title "Stellar dApp"
- A "Connect Wallet" button
- Display of connected wallet address (first 4 and last 4 characters)
- Display of XLM balance on Stellar Testnet

### Freighter Backend (`components/freighter.jsx`)

Provides the following functions:
- `checkConnection()` - Requests permission to access Freighter wallet
- `retreivePublicKey()` - Gets the user's public key
- `getBalance()` - Fetches the XLM balance from Horizon API
- `userSignTransaction()` - Signs a transaction

### Network

The app connects to the **Stellar Testnet** via Horizon API:
- https://horizon-testnet.stellar.org

## Requirements

- Freighter wallet browser extension installed
- Node.js and npm

## Dependencies

- **React** ^18.2.0 - UI framework
- **ReactDOM** ^18.2.0 - React DOM rendering
- **@stellar/freighter-api** ^4.0.0 - Freighter wallet API
- **@stellar/stellar-sdk** ^12.0.0 - Stellar SDK
- **Vite** ^7.3.1 - Build tool
- **@vitejs/plugin-react** ^4.2.0 - React plugin for Vite

## Getting Started with Freighter

1. Install the [Freighter wallet extension](https://freighter.app)
2. Create or import a Stellar account
3. Run the development server: `npm run dev`
4. Click "Connect Wallet" and approve the connection request
5. Your account info will display in the header

## Notes

- The app uses Stellar Testnet, so you can use testnet XLM for testing
- To get testnet XLM, use the [Stellar Testnet Friendbot](https://friendbot.stellar.org)

## Working Screenshots

<img width="1920" height="947" alt="{39378A53-633C-46D5-82D9-79B0C9227ECB}" src="https://github.com/user-attachments/assets/3d1d6138-0d80-4030-9d5a-4f82ee97cdfe" />

<img width="1917" height="937" alt="{1C413523-D758-400E-B719-ACB5C0D5C5EB}" src="https://github.com/user-attachments/assets/40d2c44c-6944-453b-b324-0f8a72470857" />



