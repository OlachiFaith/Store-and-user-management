const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require ('../database/database');
const User = require('./user');

class Store extends Model {}

Store.init(
  {
    // Model attributes are defined here
   id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false
      },
      storeName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'Store', // We need to choose the model name
    tableNAme: 'Stores'
  },
);

User.hasMany(Store, {
  foreignKey: 'userId',
  as: 'stores'
})

Store.belongsTo(User,{
  foreignKey: 'userId',
  as: 'user'
})


module.exports = Store