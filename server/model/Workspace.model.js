import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";
import { User } from "./User.model";

export const Workspace = sequelizeinit.define(
  "Workspace",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    name: { type: DataTypes.STRING, allowNull: false },

    roomId: { type: DataTypes.STRING, allowNull: false, unique: true },

    ownerId: { type: DataTypes.INTEGER, allowNull: false },

    createdBy: { type: DataTypes.INTEGER },
    updatedBy: { type: DataTypes.INTEGER },
    deletedBy: { type: DataTypes.INTEGER },
  },
  { timestamps: true, paranoid: true }
);

// Relasi owner
Workspace.belongsTo(User, {
  as: "owner",
  foreignKey: "ownerId",
});
