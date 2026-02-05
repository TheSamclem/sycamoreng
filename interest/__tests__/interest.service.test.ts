/// <reference types="jest" />

import { applyDailyInterest } from "../interest.service";

jest.mock("../db", () => ({
  default: {
    transaction: jest.fn((cb: any) => cb({}))
  }
}));

const mockFindAll = jest.fn();
const mockCreate = jest.fn();

jest.mock("../models/Wallet", () => ({
  Wallet: {
    findAll: mockFindAll
  }
}));

jest.mock("../models/InterestLog", () => ({
  InterestLog: {
    create: mockCreate
  }
}));

describe("applyDailyInterest", () => {
  beforeEach(() => {
    mockFindAll.mockReset();
    mockCreate.mockReset();
  });

  it("applies interest and persists logs and updates wallets", async () => {
    const walletSave = jest.fn().mockResolvedValue(undefined);
    const wallet = { id: 1, balance: "100.00", save: walletSave } as any;

    mockFindAll.mockResolvedValue([wallet]);

    await applyDailyInterest(new Date("2026-02-05"));

    expect(walletSave).toHaveBeenCalled();
    expect(mockCreate).toHaveBeenCalled();
    expect(wallet.balance).toBe("100.08");
  });
});
