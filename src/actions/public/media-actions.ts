"use server"

import {getDb} from "@/containers/server-container";
import {user} from "@/db/schema";
import {eq} from "drizzle-orm";

export async function changeAvatarUrlAction(url: string, userId: string) {
    const db = await getDb();
    
    await db.update(user)
        .set({avatarUrl: url})
        .where(eq(user.id, userId))
}

export async function changeBackgroundUrlAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(user)
        .set({backgroundUrl: url})
        .where(eq(user.id, userId))
}