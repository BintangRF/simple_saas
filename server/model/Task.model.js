import { DataTypes } from "sequelize";
import { sequelizeinit } from "../db/db";
import { User } from "./User.model";
import { Workspace } from "./Workspace.model";
import { TaskCondition } from "./TaskCondition.model";
import { CustomTaskCondition } from "./CustomTaskCondition.model";

export const Task = sequelizeinit.define(
  "Task",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    workspaceId: { type: DataTypes.INTEGER, allowNull: false },

    description: { type: DataTypes.STRING, allowNull: false },

    creatorId: { type: DataTypes.INTEGER, allowNull: false },

    assignedTo: { type: DataTypes.INTEGER, allowNull: true },

    taskConditionId: { type: DataTypes.INTEGER, allowNull: false },

    createdBy: { type: DataTypes.INTEGER },
    updatedBy: { type: DataTypes.INTEGER },
    deletedBy: { type: DataTypes.INTEGER },
  },
  { timestamps: true, paranoid: true }
);

Task.belongsTo(User, { as: "creator", foreignKey: "creatorId" });
Task.belongsTo(User, { as: "assignee", foreignKey: "assignedTo" });
Task.belongsTo(Workspace, { as: "workspace", foreignKey: "workspaceId" });

Task.belongsTo(TaskCondition, {
  as: "defaultCondition",
  foreignKey: "taskConditionId",
  constraints: false,
});

Task.belongsTo(CustomTaskCondition, {
  as: "customCondition",
  foreignKey: "taskConditionId",
  constraints: false,
});
