# LumenDrop 💧

A public-facing donation page for a creator/project built on the **Stellar Testnet**. Visitors can connect their Freighter wallet, see their XLM balance, and send tips using quick-tap presets or a custom amount.

## Features

- 🔌 **Freighter Wallet Integration** — Connect/disconnect with the Freighter browser extension
- 📊 **Live Balance** — Fetches and displays your current XLM balance on testnet
- ⚡ **Quick-Tip Buttons** — One-tap presets: 5, 10, 25, 50, 100 XLM
- ✏️ **Custom Amount** — Enter any XLM amount with keyboard support (Enter to send)
- 🔄 **Transaction Flow** — Live status: Awaiting Signature → Submitting → Confirmed ✅ / Failed ❌
- 🔗 **Explorer Link** — Confirmed transactions link to Stellar Expert for verification
- 📜 **Recent Tips Log** — Live feed of community tips fetched from the recipient's transaction history (auto-refreshes every 15s)
- 📱 **QR Code** — Display of recipient address as a scannable QR code for wallets that support QR-based sending
- 📋 **Copy Address** — One-click copy of the recipient address to clipboard
- 🎨 **Dark Theme UI** — Polished, responsive design with animations, hover states, and micro-interactions
- 🔐 **Stellar Testnet** — All transactions execute on the Stellar testnet (no real funds)

## Screenshots

### Wallet Connected State
![Wallet Connected](screenshots/connected.svg)

*Freighter wallet connected, recipient address visible, QR code displayed, recent tips sidebar*

### Balance Display
![Balance Display](screenshots/balance.svg)

*Connected wallet showing 1,250.00 XLM balance with quick-tip presets and custom amount field*

### Successful Testnet Transaction
![Successful Transaction](screenshots/transaction-success.svg)

*Transaction confirmation showing "Tip sent! 10 XLM" with transaction hash linked to Stellar Expert*

### Transaction Result
![Transaction Result](screenshots/transaction-result.svg)

*Close-up of the transaction result panel: ✅ status, amount, hash with explorer link, and thank-you message*

## Tech Stack

| Layer          | Technology                                      |
| -------------- | ----------------------------------------------- |
| Framework      | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Build Tool     | [Vite 6](https://vitejs.dev/)                   |
| Stellar SDK    | [@stellar/stellar-sdk](https://www.npmjs.com/package/@stellar/stellar-sdk) v13 |
| Wallet         | [@stellar/freighter-api](https://www.npmjs.com/package/@stellar/freighter-api) v4 |
| QR Code        | [qrcode.react](https://www.npmjs.com/package/qrcode.react) v4 |
| Styling        | Custom CSS with CSS variables, dark theme        |

## Prerequisites

1. **Node.js** ≥ 18
2. **Freighter Browser Extension** — [Install Freighter](https://freighter.app/) and switch to **Testnet**
3. **Funded Testnet Account** — Use the [Stellar Friendbot](https://laboratory.stellar.org/#account-creator?network=test) to fund your Freighter account with test XLM

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/lumendrop.git
cd lumendrop
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Recipient Address (Optional)

Copy the example environment file and update the address:

```bash
cp .env.example .env
```

Then edit `.env` with your own Stellar testnet public key:

```env
VITE_RECIPIENT_ADDRESS=YOUR_TESTNET_PUBLIC_KEY_HERE
```

If not set, the default placeholder address is used. No source code edits needed.

### 4. Start the Dev Server

```bash
npm run dev
```

The app opens at [http://localhost:3000](http://localhost:3000).

### 5. Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. Open the app in your browser
2. Ensure Freighter is installed and set to **Testnet**
3. Click **Connect Freighter Wallet**
4. Your balance appears at the top of the tipping section
5. Select a quick-tip preset or enter a custom XLM amount
6. Click **Send Tip**
7. Freighter prompts you to sign the transaction
8. Watch the status update: Awaiting Signature → Submitting → Confirmed
9. View your transaction on Stellar Expert via the explorer link
10. See your tip appear in the Recent Tips feed on the right

## Project Structure

```
lumendrop/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── README.md               # Project documentation
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Main application component
    ├── App.css             # Component styles
    ├── index.css           # Global styles and CSS variables
    ├── types.ts            # TypeScript type definitions
    ├── vite-env.d.ts       # Vite type declarations
    ├── utils/
    │   └── stellar.ts      # Stellar SDK utilities (balance, send, tips fetch)
    ├── hooks/
    │   ├── useWallet.ts    # Freighter wallet connection & balance hook
    │   └── useRecentTips.ts # Recent tips polling hook
    └── components/
        ├── BalanceDisplay.tsx    # XLM balance display
        ├── CustomAmount.tsx      # Custom tip amount input
        ├── RecipientInfo.tsx     # Recipient address + QR code
        ├── RecentTips.tsx        # Live tip feed sidebar
        ├── TipButtons.tsx        # Quick-tip preset buttons
        ├── TransactionStatus.tsx # Transaction lifecycle status
        └── WalletConnect.tsx     # Connect/disconnect button
```

## How It Works

### Wallet Connection
The `useWallet` hook checks if Freighter is installed, requests the public key, and fetches the account's XLM balance from Horizon Testnet. The connection state persists across page refreshes via an initial auto-detect check.

### Transaction Sending
1. A `Payment` operation is built using `@stellar/stellar-sdk` `TransactionBuilder`
2. The XDR is passed to Freighter's `signTransaction` for user approval
3. The signed transaction is submitted to Horizon Testnet
4. Status transitions through: `awaiting_signature` → `submitting` → `confirmed` or `failed`

### Recent Tips
The sidebar polls the Horizon `/accounts/{address}/payments` endpoint every 15 seconds, displaying inbound native XLM payments to the recipient address in reverse chronological order.

## License

MIT
