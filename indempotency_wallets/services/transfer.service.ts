import sequelize from "../db";
import { Wallet } from "../models/Wallet";

import { TransactionLog, TransactionStatus } from "../models/TransactionLogs";
export async function transferMoney({
  fromWalletId,
  toWalletId,
  amount,
  idempotencyKey
}: {
  fromWalletId: number;
  toWalletId: number;
  amount: number;
  idempotencyKey: string;
}) {
  // 1. Check idempotency
  const existing = await TransactionLog.findOne({
    where: { idempotencyKey }
  });

  if (existing) {
    return { status: existing.status };
  }

  // 2. Create PENDING transaction log
  const transactionLog = await TransactionLog.create({
    idempotencyKey,
    status: TransactionStatus.PENDING
  });

  try {
    await sequelize.transaction(async (t) => {
      // 3. Lock wallets to prevent race conditions
      const fromWallet = await Wallet.findByPk(fromWalletId, {
        transaction: t,
        lock: t.LOCK.UPDATE
      });

      const toWallet = await Wallet.findByPk(toWalletId, {
        transaction: t,
        lock: t.LOCK.UPDATE
      });

      if (!fromWallet || !toWallet) {
        throw new Error("Wallet not found");
      }

      if (Number(fromWallet.balance) < amount) {
        throw new Error("Insufficient funds");
      }

      // 4. Update balances
      fromWallet.balance = (
        Number(fromWallet.balance) - amount
      ).toFixed(2);

      toWallet.balance = (
        Number(toWallet.balance) + amount
      ).toFixed(2);

      await fromWallet.save({ transaction: t });
      await toWallet.save({ transaction: t });

      // 5. Mark transaction success
      transactionLog.status = TransactionStatus.SUCCESS;
      await transactionLog.save({ transaction: t });
    });

    return { status: TransactionStatus.SUCCESS };

  } catch (error) {
    transactionLog.status = TransactionStatus.FAILED;
    await transactionLog.save();
    throw error;
  }
}
