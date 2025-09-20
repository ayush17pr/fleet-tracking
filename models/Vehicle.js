import { Sequelize, DataTypes } from 'sequelize';

// Connect to MySQL
const sequelize = new Sequelize('fleetDB', 'root', 'nani17', {
  host: 'localhost',
  dialect: 'mysql'
});

// Define Vehicle model
const Vehicle = sequelize.define('Vehicle', {
  name: { type: DataTypes.STRING, allowNull: false },
  lat: { type: DataTypes.FLOAT, allowNull: false },
  lng: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.STRING, allowNull: false }
});

// Sync model with DB
await sequelize.sync();

export { Vehicle, sequelize };
