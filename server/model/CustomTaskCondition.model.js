import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";

export const CustomTaskCondition = sequelizeinit.define(
  "CustomTaskCondition",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    workspaceId: { type: DataTypes.INTEGER, allowNull: false },

    name: { type: DataTypes.STRING, allowNull: false },
  },
  { timestamps: true, paranoid: true }
);
