import express from "express";
import sequelize from "./db";
import "./models/Wallet";
import "./models/TransactionLog";
import transferRoutes from "./routes/transfer.route";
const app = express();
app.use(express.json());

app.use("/api", transferRoutes);

async function start() {
  await sequelize.authenticate();
  console.log("Database connected");
  app.listen(3000, () => console.log("Server running on port 3000"));
}

start();
