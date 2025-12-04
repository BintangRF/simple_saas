import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";

export const WorkspaceMember = sequelizeinit.define(
  "WorkspaceMember",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    userId: { type: DataTypes.INTEGER, allowNull: false },

    workspaceId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { timestamps: true, paranoid: true }
);

User.belongsToMany(Workspace, {
  through: WorkspaceMember,
  as: "workspaces",
  foreignKey: "userId",
});

Workspace.belongsToMany(User, {
  through: WorkspaceMember,
  as: "members",
  foreignKey: "workspaceId",
});
