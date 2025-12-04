// seeders/seedCustomTaskConditions.js
import { CustomTaskCondition } from "../models";

export const seedCustomTaskConditions = async (workspaces) => {
  if (!workspaces || workspaces.length === 0) return [];

  const results = [];

  // contoh: setiap workspace dapat satu custom condition untuk demo
  for (const ws of workspaces) {
    const name = `custom_for_${ws.id}`;
    const [instance] = await CustomTaskCondition.findOrCreate({
      where: { workspaceId: ws.id, name },
      defaults: { workspaceId: ws.id, name },
    });
    results.push(instance);
  }

  return results;
};
