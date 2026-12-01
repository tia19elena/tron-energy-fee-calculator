# TRON USDT-TRC20 Energy & Gas Fee Calculator (CLI)

Zero-dependency Node.js CLI & module to estimate how much TRX and USD you save by delegating **65,000** or **131,000 TRON Energy** instead of burning 13.6–27.2 TRX per USDT-TRC20 transfer.

> **Interactive Web Suite & Wallet Guides:**
> - Live TRC20 Energy Savings Calculator: [https://gas.spaceiax.com/trc20-energy-calculator/](https://gas.spaceiax.com/trc20-energy-calculator/)
> - Batch USDT Payroll Fee Estimator (with CSV export): [https://gas.spaceiax.com/batch-usdt-fee-estimator/](https://gas.spaceiax.com/batch-usdt-fee-estimator/)
> - TRX Stake 2.0 vs. Renting ROI Model: [https://gas.spaceiax.com/trx-staking-vs-renting/](https://gas.spaceiax.com/trx-staking-vs-renting/)

## Why USDT-TRC20 Transfers Cost 13.6–27.2 TRX

On TRON mainnet, calling the TRC20 `transfer` smart contract consumes **Energy** in addition to ~345 Bandwidth:

| Recipient Address State | Energy Required | Burn TRX Directly | Rent 1h TRON Energy | Savings |
| --- | --- | --- | --- | --- |
| Recipient already holds USDT | 65,000 Energy | ~13.6 TRX ($3.26) | ~2.6 TRX ($0.62) | **~80%** |
| Empty / brand-new USDT address | 131,000 Energy | ~27.2 TRX ($6.53) | ~5.2 TRX ($1.25) | **~80%** |

## Quick Usage

Requires Node.js 18+ (zero external dependencies):

```bash
# Estimate 30 monthly transfers to funded USDT wallets (65,000 Energy each)
node index.mjs 30

# Estimate 20 transfers to empty / new addresses (131,000 Energy each)
node index.mjs 20 --empty

# Override TRX market price
TRX_PRICE_USD=0.26 node index.mjs 50
```

## Programmatic Import

```js
import { estimateTrc20Fee } from "./index.mjs";

const result = estimateTrc20Fee(30, false);
console.log(result);
```

## Troubleshooting & Wallet Guides

- [Reduce Trust Wallet USDT-TRC20 Fees](https://gas.spaceiax.com/guides/trust-wallet-trc20-usdt-fee/)
- [Fix TRON OUT_OF_ENERGY Failed Transfers](https://gas.spaceiax.com/guides/out-of-energy-tron-error-fix/)
- [65,000 vs 131,000 TRON Energy Explained](https://gas.spaceiax.com/guides/65000-vs-131000-tron-energy/)
- [How Much TRX to Stake for Free USDT-TRC20 Transfers](https://gas.spaceiax.com/guides/how-much-trx-to-stake-for-free-usdt/)

## License

MIT
