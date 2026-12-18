import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as schema from "./auth-schema";
import {getService} from "@/containers/server-container";

const databaseService = await getService("databaseService");

export const auth = betterAuth({
  database: drizzleAdapter(databaseService.db, { provider: "sqlite", schema }),
  baseURL: process.env.BETTER_AUTH_URL,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    }
  }
});
