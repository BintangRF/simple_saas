import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";
import { User } from "./User.model";

export const Transaction = sequelizeinit.define(
  "Transaction",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    userId: { type: DataTypes.INTEGER, allowNull: false },

    amount: { type: DataTypes.INTEGER, allowNull: false },

    paymentProvider: { type: DataTypes.STRING, allowNull: false },

    paymentStatus: { type: DataTypes.STRING, allowNull: false },

    accessType: { type: DataTypes.STRING, allowNull: false }, // premium, addon, etc
  },
  { timestamps: true, paranoid: true }
);

Transaction.belongsTo(User, { as: "user", foreignKey: "userId" });
