import { DataTypes } from "sequelize";
import sequelize from "../sequelize.js";

const Day = sequelize.define(
  "Day",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    total: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: "Day",
    timestamps: false,
  },
);

export default Day;
