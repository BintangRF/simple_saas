// seeders/seedWorkspaceMembers.js
import { WorkspaceMember } from "../model/WorkspaceMember.model";

export const seedWorkspaceMembers = async (users, workspaces) => {
  const [u1, u2] = users;
  const [w1, w2] = workspaces;

  return await WorkspaceMember.bulkCreate([
    {
      workspace_id: w1.id,
      user_id: u1.id,
    },
    {
      workspace_id: w2.id,
      user_id: u2.id,
    },
    {
      workspace_id: w1.id,
      user_id: u2.id,
    },
  ]);
};
