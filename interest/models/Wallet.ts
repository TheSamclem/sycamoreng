import { Model, DataTypes } from "sequelize";
import sequelize from "../db";

export class Wallet extends Model {
  declare id: number;
  declare balance: string; // stored as string for precision
}

Wallet.init(
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    balance: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "wallets",
    timestamps: true
  }
);
