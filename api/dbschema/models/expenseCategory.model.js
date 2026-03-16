import { DataTypes } from "sequelize";
import sequelize from "../sequelize.js";

const ExpenseCategory = sequelize.define(
  "ExpenseCategory",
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
    tableName: "expenseCategory",
    timestamps: false,
  },
);

export default ExpenseCategory;
