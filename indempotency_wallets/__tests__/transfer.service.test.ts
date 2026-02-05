/// <reference types="jest" />

import { transferMoney } from "../services/transfer.service";

const mockFindOne = jest.fn();
const mockCreateTx = jest.fn();

jest.mock("../models/TransactionLogs", () => ({
  TransactionLog: {
    findOne: mockFindOne,
    create: mockCreateTx
  },
  TransactionStatus: {
    PENDING: "PENDING",
    SUCCESS: "SUCCESS",
    FAILED: "FAILED"
  }
}));

const mockFindByPk = jest.fn();

jest.mock("../models/Wallet", () => ({
  Wallet: {
    findByPk: mockFindByPk
  }
}));

jest.mock("../db", () => ({
  default: {
    transaction: jest.fn((cb: any) => cb({ LOCK: { UPDATE: {} } }))
  }
}));

describe("transferMoney", () => {
  beforeEach(() => {
    mockFindOne.mockReset();
    mockCreateTx.mockReset();
    mockFindByPk.mockReset();
  });

  it("returns existing status when idempotency key exists", async () => {
    mockFindOne.mockResolvedValue({ status: "SUCCESS" });

    const res = await transferMoney({ fromWalletId: 1, toWalletId: 2, amount: 10, idempotencyKey: "k1" });

    expect(res).toEqual({ status: "SUCCESS" });
  });

  it("performs a successful transfer", async () => {
    mockFindOne.mockResolvedValue(null);

    const txSave = jest.fn().mockResolvedValue(undefined);
    mockCreateTx.mockResolvedValue({ status: "PENDING", save: txSave });

    const fromSave = jest.fn().mockResolvedValue(undefined);
    const toSave = jest.fn().mockResolvedValue(undefined);

    mockFindByPk.mockImplementation((id: number) => {
      if (id === 1) return { id: 1, balance: "100.00", save: fromSave };
      return { id: 2, balance: "0.00", save: toSave };
    });

    const res = await transferMoney({ fromWalletId: 1, toWalletId: 2, amount: 25, idempotencyKey: "k2" });

    expect(res).toEqual({ status: "SUCCESS" });
    expect(fromSave).toHaveBeenCalled();
    expect(toSave).toHaveBeenCalled();
    expect(txSave).toHaveBeenCalled();
  });

  it("marks transaction failed on error", async () => {
    mockFindOne.mockResolvedValue(null);

    const txSave = jest.fn().mockResolvedValue(undefined);
    mockCreateTx.mockResolvedValue({ status: "PENDING", save: txSave });

    const fromSave = jest.fn();

    mockFindByPk.mockImplementation((id: number) => {
      if (id === 1) return { id: 1, balance: "10.00", save: fromSave };
      return { id: 2, balance: "0.00", save: jest.fn() };
    });

    await expect(
      transferMoney({ fromWalletId: 1, toWalletId: 2, amount: 50, idempotencyKey: "k3" })
    ).rejects.toThrow();

    expect(txSave).toHaveBeenCalled();
  });
});
