'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('newsletters', 'publishedAt', {
      type: Sequelize.DATE,
      allowNull: true,
      after: 'status'
    });

    // Backfill publishedAt for already-published newsletters
    await queryInterface.sequelize.query(
      'UPDATE newsletters SET publishedAt = createdAt WHERE status = 1 AND publishedAt IS NULL'
    );
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('newsletters', 'publishedAt');
  }
};
