// seeders/seedTasks.js
import { Task } from "../models";

export const seedTasks = async (
  users,
  workspaces,
  defaultConditions = [],
  customConditions = []
) => {
  if (!users || users.length === 0 || !workspaces || workspaces.length === 0)
    return [];

  const [u1, u2] = users;
  const [w1, w2] = workspaces;

  // pilih beberapa condition id
  const defaultCondId = defaultConditions[0]?.id ?? null;
  const defaultCondId2 = defaultConditions[1]?.id ?? defaultCondId;
  const customCondForW1 =
    customConditions.find((c) => c.workspaceId === w1.id)?.id ?? null;
  const customCondForW2 =
    customConditions.find((c) => c.workspaceId === w2.id)?.id ?? null;

  const tasksData = [
    {
      workspaceId: w1.id,
      title: "Setup project",
      description: "Initialize repo + boilerplate",
      taskConditionId: defaultCondId, // pakai default condition
      creatorId: u1.id,
      createdBy: u1.id,
    },
    {
      workspaceId: w1.id,
      title: "Create UI",
      description: "Dashboard + form",
      taskConditionId: defaultCondId2,
      creatorId: u2.id,
      createdBy: u2.id,
    },
    {
      workspaceId: w2.id,
      title: "Integrate API",
      description: "Auth + workspace",
      taskConditionId: customCondForW2 ?? defaultCondId,
      creatorId: u2.id,
      createdBy: u2.id,
    },
    // contoh task yang pakai custom condition di workspace 1
    {
      workspaceId: w1.id,
      title: "Custom workflow task",
      description: "Task yang menggunakan custom condition workspace 1",
      taskConditionId: customCondForW1 ?? defaultCondId,
      creatorId: u1.id,
      createdBy: u1.id,
    },
  ];

  const created = await Task.bulkCreate(tasksData, { returning: true });
  return created;
};
