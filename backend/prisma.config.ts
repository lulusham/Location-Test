import "dotenv/config";               // ← REQUIRED so Prisma can read .env
import { defineConfig } from "@prisma/config";

export default defineConfig({
  datasource: {
    adapter: "postgresql",
    url: process.env.DATABASE_URL!,   // ← now will NOT be undefined
  },
});
