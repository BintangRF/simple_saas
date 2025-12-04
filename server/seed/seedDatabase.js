// seeders/index.js
import { seedUsers } from "./seedUsers";
import { seedWorkspaces } from "./seedWorkspaces";
import { seedWorkspaceMembers } from "./seedWorkspaceMembers";
import { seedTaskConditions } from "./seedTaskConditions";
import { seedCustomTaskConditions } from "./seedCustomTaskConditions";
import { seedTasks } from "./seedTasks";

export const seedDatabase = async () => {
  try {
    console.log("Seeding database...");

    const users = await seedUsers();
    console.log("Users created:", users.length);

    const workspaces = await seedWorkspaces(users);
    console.log("Workspaces created:", workspaces.length);

    await seedWorkspaceMembers(users, workspaces);
    console.log("Workspace members seeded.");

    // default global task conditions
    const defaultConditions = await seedTaskConditions();
    console.log(
      "Default task conditions seeded:",
      defaultConditions.map((c) => c.name).join(", ")
    );

    // custom task conditions per workspace
    const customConditions = await seedCustomTaskConditions(workspaces);
    console.log("Custom task conditions seeded:", customConditions.length);

    // tasks (menggunakan defaultConditions + customConditions)
    await seedTasks(users, workspaces, defaultConditions, customConditions);
    console.log("Tasks seeded.");

    console.log("Database seeded successfully");
  } catch (err) {
    console.error("Error during seeding:", err);
  }
};
