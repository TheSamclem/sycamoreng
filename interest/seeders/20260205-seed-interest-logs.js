"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      "interest_logs",
      [
        {
          walletId: 1,
          date: new Date().toISOString().split("T")[0],
          interestAmount: "2.500000",
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("interest_logs", null, {});
  }
};
