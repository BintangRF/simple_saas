// seeders/seedTaskConditions.js

import { TaskCondition } from "../model/TaskCondition.model";

export const seedTaskConditions = async () => {
  const defaults = [
    { name: "ready" },
    { name: "develop" },
    { name: "fixed" },
    { name: "completed" },
    { name: "cancelled" },
  ];

  // Upsert style: create only if not exists (so seeder idempotent-ish)
  const created = [];
  for (const d of defaults) {
    const [instance] = await TaskCondition.findOrCreate({
      where: { name: d.name },
      defaults: d,
    });
    created.push(instance);
  }

  return created;
};
