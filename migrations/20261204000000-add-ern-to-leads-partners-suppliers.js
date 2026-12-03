'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const columnDef = {
      type: Sequelize.STRING(32),
      allowNull: true,
      unique: true
    };

    await queryInterface.addColumn('leads', 'ern', columnDef);
    await queryInterface.addColumn('channelPartners', 'ern', columnDef);
    await queryInterface.addColumn('suppliers', 'ern', columnDef);
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('leads', 'ern');
    await queryInterface.removeColumn('channelPartners', 'ern');
    await queryInterface.removeColumn('suppliers', 'ern');
  }
};
