import {betterAuth} from "better-auth";
import {drizzleAdapter} from "better-auth/adapters/drizzle";
import * as schema from "./auth-schema";
import {getDb} from "@/containers/server-container";

let authInstance: ReturnType<typeof createAuth> | null = null;

function createAuth(db: Awaited<ReturnType<typeof getDb>>) {
    return betterAuth({
        database: drizzleAdapter(db, {provider: "sqlite", schema}),
        baseURL: process.env.BETTER_AUTH_URL,
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID!,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET!, 
                mapProfileToUser: (profile) => {
                    return {
                        name: generateUsername(profile.name)
                    }
                }
            },
        },
    });
}

export async function getAuth() {
    if (!authInstance) {
        const db = await getDb();
        authInstance = createAuth(db);
    }
    return authInstance;
}

function generateUsername(name: string) {
    const id = crypto.randomUUID().replaceAll(/[^a-z0-9]/g, "");

    const cleanName = name
        .trim()
        .normalize("NFD") // smaže diakritku
        .toLowerCase()
        .replaceAll(/[^a-z0-9_]/g, "");

    const maxNamePartLength = 14;
    const namePart = cleanName.slice(0, maxNamePartLength);
    const full = namePart + id;
    return full.slice(0, 20);
}
