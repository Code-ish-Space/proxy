import { config } from "dotenv";
config();
export const siteConfig = {
  frontend: process.env.FRONTEND,
  backend: process.env.BACKEND,
  port: process.env.PORT ?? 4001,
};
