// seeders/seedWorkspaces.js

import { Workspace } from "../model/Workspace.model";

export const seedWorkspaces = async (users) => {
  const [u1, u2] = users;

  const workspaces = await Workspace.bulkCreate([
    {
      name: "Project Alpha",
      description: "Workspace Bintang",
      owner_id: u1.id,
    },
    {
      name: "Project Ayla",
      description: "Workspace Ayla",
      owner_id: u2.id,
    },
  ]);

  return workspaces;
};
