import { Model, DataTypes } from "sequelize";
import sequelize from "../db";

export enum TransactionStatus {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

export class TransactionLog extends Model {
  declare id: number;
  declare idempotencyKey: string;
  declare status: TransactionStatus;
}

TransactionLog.init(
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    idempotencyKey: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    status: {
      type: DataTypes.ENUM(...Object.values(TransactionStatus)),
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "transaction_logs",
    timestamps: true
  }
);
