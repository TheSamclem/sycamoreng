"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      "transaction_logs",
      [
        {
          idempotencyKey: "seed-key-1",
          status: "SUCCESS",
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("transaction_logs", null, {});
  }
};
