#!/usr/bin/env node
/**
 * TRON USDT-TRC20 能量租赁与直接烧毁 TRX 成本对比命令行计算器。
 * 业务职责：根据收款地址是否已持有 USDT（决定 65,000 或 131,000 能量消耗）、转账笔数与 TRX 价格，
 * 测算直接烧毁 TRX 与按需租赁 TRON 能量的单笔及月度费用差额。
 * 边界条件：输入笔数小于 1 时默认按 1 笔计算；仅用于本地费用估算，不联网也不接触私钥。
 */

const TRX_PRICE_USD = Number(process.env.TRX_PRICE_USD || 0.24);
const BURN_TRX_FUNDED = 13.6;
const BURN_TRX_EMPTY = 27.2;
const RENT_TRX_FUNDED = 2.6;
const RENT_TRX_EMPTY = 5.2;

/**
 * 计算单笔及总笔数的 USDT-TRC20 烧毁与租能量费用明细。
 * @param {number} count 转账笔数
 * @param {boolean} isEmptyRecipient 收款地址是否无 USDT 余额（true 消耗 131,000 能量，false 消耗 65,000 能量）
 * @returns {{count: number, energyPerTx: number, burnTrx: number, rentTrx: number, savedTrx: number, savedUsd: number, savingsPct: number}} 费用测算结果
 */
export function estimateTrc20Fee(count = 1, isEmptyRecipient = false) {
  const safeCount = Math.max(1, Math.floor(Number(count) || 1));
  const energyPerTx = isEmptyRecipient ? 131000 : 65000;
  const burnTrx = safeCount * (isEmptyRecipient ? BURN_TRX_EMPTY : BURN_TRX_FUNDED);
  const rentTrx = safeCount * (isEmptyRecipient ? RENT_TRX_EMPTY : RENT_TRX_FUNDED);
  const savedTrx = burnTrx - rentTrx;
  const savedUsd = savedTrx * TRX_PRICE_USD;
  const savingsPct = (savedTrx / burnTrx) * 100;
  return { count: safeCount, energyPerTx, burnTrx, rentTrx, savedTrx, savedUsd, savingsPct };
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}`) {
  const args = process.argv.slice(2);
  const count = Number(args.find((a) => /^\d+$/.test(a)) || 10);
  const isEmpty = args.includes("--empty");
  const r = estimateTrc20Fee(count, isEmpty);
  console.log(`USDT-TRC20 Fee Estimate (${r.count} transfers, ${r.energyPerTx.toLocaleString()} Energy/tx, TRX=$${TRX_PRICE_USD})`);
  console.log(`  Burn TRX directly : ${r.burnTrx.toFixed(1)} TRX ($${(r.burnTrx * TRX_PRICE_USD).toFixed(2)})`);
  console.log(`  Rent TRON Energy  : ${r.rentTrx.toFixed(1)} TRX ($${(r.rentTrx * TRX_PRICE_USD).toFixed(2)})`);
  console.log(`  Estimated Savings : ${r.savedTrx.toFixed(1)} TRX ($${r.savedUsd.toFixed(2)}, ${r.savingsPct.toFixed(1)}%)`);
  console.log(`\nInteractive web calculators & wallet playbooks: https://gas.spaceiax.com/trc20-energy-calculator/`);
}
