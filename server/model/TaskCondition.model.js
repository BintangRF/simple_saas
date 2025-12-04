import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";

export const TaskCondition = sequelizeinit.define(
  "TaskCondition",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
  },
  { timestamps: true, paranoid: true }
);
