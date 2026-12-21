import {getDb} from "@/containers/server-container";
import {eq} from "drizzle-orm";
import {user} from "@/db/schema";

export async function changeAvatarUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(user)
        .set({avatarUrl: url})
        .where(eq(user.id, userId))
}

export async function changeBackgroundUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(user)
        .set({backgroundUrl: url})
        .where(eq(user.id, userId))
}