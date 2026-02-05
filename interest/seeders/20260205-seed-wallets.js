"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      "wallets",
      [
        {
          balance: "1000.00",
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          balance: "250.50",
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("wallets", null, {});
  }
};
