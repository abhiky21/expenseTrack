import { DataTypes } from "sequelize";
import sequelize from "../sequelize.js";

const Income = sequelize.define(
  "Income",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    icon: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: {
        model: "user",
        key: "id",
      },
    },
  },
  {
    tableName: "income",
    timestamps: false,
  },
);

export default Income;
