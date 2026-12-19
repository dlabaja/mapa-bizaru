import {betterAuth} from "better-auth";
import {drizzleAdapter} from "better-auth/adapters/drizzle";
import * as schema from "@/db/schema";
import {getDb, getService} from "@/containers/server-container";
import {User} from "@/models/user";
import {changeAvatarUrlAction} from "@/actions/media-actions";
import {RouterService} from "@/services/router-service";
import {DbClient} from "@/services/database-service";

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
                        name: generateUsername(profile.name),
                        image: profile.picture
                    }
                }
            },
        },
        databaseHooks: {
            user: {
                create: {
                    after: async (user) => {
                        const avatarUrl = await saveAvatarAndGetPath(user.id, user.image || "");
                        await changeAvatarUrlAction(avatarUrl, user.id);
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

async function saveAvatarAndGetPath(userId: string, imageUrl?: string) {
    const mediaService = await getService("mediaService");
    const routerService = await getService("routerService");
    const defaultUrl = User.getDefaultAvatarUrl(routerService);
    
    if (!imageUrl) {
        return defaultUrl;
    }

    const image = await mediaService.fetchMedia(imageUrl);
    
    if (!image) {
        return defaultUrl;
    }
    
    const path = routerService.join("avatar", userId);
    const url = routerService.absPath(path);
    await mediaService.saveMedia(path, image)
    return url;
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
