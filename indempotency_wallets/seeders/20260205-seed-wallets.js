"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      "wallets",
      [
        {
          balance: "500.00",
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          balance: "0.00",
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
