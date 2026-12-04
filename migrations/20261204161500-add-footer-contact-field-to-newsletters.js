'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('newsletters', 'footerContactField', {
      type: Sequelize.TEXT('long'),
      allowNull: true,
      after: 'htmlContent'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('newsletters', 'footerContactField');
  }
};
