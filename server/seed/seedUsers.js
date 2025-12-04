// seeders/seedUsers.js
import bcrypt from "bcrypt";
import { User } from "../model/User.model";

export const seedUsers = async () => {
  const now = new Date();
  const tenYears = new Date(now.setFullYear(now.getFullYear() + 10));

  const usersData = [
    {
      username: "Bintang",
      password: "password123",
      isPremium: false,
      premiumExpiredAt: null,
      role: "user",
    },
    {
      username: "Ayla",
      password: "password123",
      isPremium: true,
      premiumExpiredAt: tenYears,
      role: "user",
    },
    {
      username: "Admin",
      password: "password123",
      isPremium: true,
      premiumExpiredAt: tenYears,
      role: "admin_global",
    },
  ];

  const users = [];

  for (const data of usersData) {
    const hashed = await bcrypt.hash(data.password, 10);
    const user = await User.create({ ...data, password: hashed });
    users.push(user);
  }

  return users;
};
