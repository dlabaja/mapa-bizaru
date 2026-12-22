import {betterAuth} from "better-auth";
import {drizzleAdapter} from "better-auth/adapters/drizzle";
import * as schema from "@/db/schema";
import {getDb, getService} from "@/containers/server-container";
import {User} from "@/models/user";
import {DbClient} from "@/services/database-service";
import {afterRegistrationAction, generateUsernameAction} from "@/actions/internal/register-actions";
import {RouterService} from "@/services/router-service/router-service.abstract";

export type Auth = ReturnType<typeof createAuth>

let authInstance: Auth | null = null;

function createAuth(db: DbClient, routerService: RouterService) {
    return betterAuth({
        database: drizzleAdapter(db, {provider: "sqlite", schema}),
        baseURL: routerService.baseUrl,
        user: {
            fields: {
                name: "username",
                image: "avatarUrl",
            },
            additionalFields: {
                admin: {
                    type: "boolean",
                    required: true,
                    defaultValue: false,
                    input: false
                },
                backgroundUrl: {
                    type: "string",
                    required: true,
                    defaultValue: User.getDefaultBackgroundUrl(routerService),
                    input: false,
                },
            },
        },
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID!,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
                mapProfileToUser: (profile) => {
                    return {
                        name: generateUsernameAction(profile.name),
                        image: profile.picture
                    }
                }
            },
        },
        databaseHooks: {
            user: {
                create: {
                    after: async (user) => {
                        const loggingService = await getService("loggingService");
                        
                        try {
                            await afterRegistrationAction(user.id, user.name, user.image || null);
                        }
                        catch (e) {
                            loggingService.log(`Error during afterRegistration, ${e}`)
                        }
                    }
                }
            }
        }
    });
}

export async function getAuth() {
    const db = await getDb();
    const routerService = await getService("routerService");

    if (!authInstance) {
        authInstance = createAuth(db, routerService);
    }
    return authInstance;
}

