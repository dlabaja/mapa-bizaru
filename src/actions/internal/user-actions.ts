import {getDb} from "@/containers/server-container";
import {User} from "@/models/user";
import {user as userSchema} from "@/db/schema";
import {eq} from "drizzle-orm";

export async function getUserProfileAction(username: string) {
    const db = await getDb()
    return await db.query.user.findFirst({
        with: {
            posts: {
                with: {
                    media: true
                }
            },
            pointVisited: {
                with: {
                    point: {
                        with: {
                            previewImg: true
                        }
                    }
                }
            },
            pointLikes: {
                with: {
                    point: {
                        with: {
                            previewImg: true
                        }
                    }
                }
            }
        },
        where: {
            username: username
        }
    }) as User | null
}

export async function changeAvatarUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(userSchema)
        .set({avatarUrl: url})
        .where(eq(userSchema.id, userId))
}

export async function changeBackgroundUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(userSchema)
        .set({backgroundUrl: url})
        .where(eq(userSchema.id, userId))
}