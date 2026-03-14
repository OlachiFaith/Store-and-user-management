const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("backend2", "root", "0l@ch1F@1th", {
  host: "localhost",
  dialect: 'mysql'
});

module.exports = sequelize