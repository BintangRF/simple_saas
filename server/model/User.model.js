import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";

export const User = sequelizeinit.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    username: { type: DataTypes.STRING, allowNull: false },

    password: { type: DataTypes.STRING, allowNull: false },

    role: {
      type: DataTypes.ENUM("admin_global", "user"),
      allowNull: false,
      defaultValue: "user",
    },

    isPremium: { type: DataTypes.BOOLEAN, defaultValue: false },

    premiumExpiredAt: { type: DataTypes.DATE, allowNull: true },
  },
  { timestamps: true, paranoid: true }
);
