import { Model, DataTypes } from "sequelize";
import sequelize from "../db";

export class InterestLog extends Model {
  declare id: number;
  declare walletId: number;
  declare date: string;
  declare interestAmount: string;
}

InterestLog.init(
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    walletId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    interestAmount: {
      type: DataTypes.DECIMAL(18, 6),
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "interest_logs",
    timestamps: true
  }
);
