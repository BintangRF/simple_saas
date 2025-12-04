import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelizeinit } from "./db/db";
import { seedDatabase } from "./seed/seedDatabase";

dotenv.config();

const app = express();
app.set("trust proxy", true);
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.FE_URL, credentials: true }));

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json("simple saas backend");
});

sequelizeinit
  .authenticate()
  .then(() => {
    console.log("Berhasil terhubung ke database");
    return sequelize.sync();
  })
  .then(async () => {
    if (process.env.NODE_ENV === "development") {
      await seedDatabase();
    }
  })
  .catch((err) => {
    console.error("Tidak dapat konek ke database:", err);
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
