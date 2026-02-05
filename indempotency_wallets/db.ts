    import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME || "wallet_db",
  process.env.DB_USER || "postgres",
  process.env.DB_PASS || "password",
  {
    host: "localhost",
    dialect: "postgres",
    logging: false
  }
);

export default sequelize;
