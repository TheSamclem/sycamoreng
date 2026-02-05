import Decimal from "decimal.js";
import sequelize from "./db";
import { Wallet } from "./models/Wallet";
import { InterestLog } from "./models/InterestLog";

const ANNUAL_RATE = new Decimal("0.275"); // 27.5%
const DAYS_IN_YEAR = new Decimal("365");

export async function applyDailyInterest(runDate = new Date()) {
  const date = runDate.toISOString().split("T")[0];

  return sequelize.transaction(async (t) => {
    const wallets = await Wallet.findAll({ transaction: t });

    for (const wallet of wallets) {
      const balance = new Decimal(wallet.balance);

      // daily interest = balance * (annual_rate / 365)
      const dailyInterest = balance.mul(
        ANNUAL_RATE.div(DAYS_IN_YEAR)
      );

      // update wallet balance
      wallet.balance = balance
        .add(dailyInterest)
        .toFixed(2);

      await wallet.save({ transaction: t });

      // persist interest log
      await InterestLog.create(
        {
          walletId: wallet.id,
          date,
          interestAmount: dailyInterest.toFixed(6)
        },
        { transaction: t }
      );
    }
  });
}
