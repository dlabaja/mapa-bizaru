import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as schema from "./auth-schema";
import {getService} from "@/containers/server-container";

const databaseService = await getService("databaseService");

export const auth = betterAuth({
  database: drizzleAdapter(databaseService.db, { provider: "sqlite", schema }),
  baseURL: "http://localhost:3000/",
});
