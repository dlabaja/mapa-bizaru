"use server"

import {getDb, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest} from "@/utils/response-utils";
import {user as userSchema} from "@/db/schema";
import {eq} from "drizzle-orm";

export async function changeUsernameAction(username: string) {
    const user = await getSession();
    const db = await getDb();

    if (!user) {
        return unauthorized();
    }

    if (username.length < 6 || username.length > 20) {
        return badRequest("Invalid username length, must be between 6 and 20 chars");
    }

    await db.update(userSchema)
        .set({username: username})
        .where(eq(userSchema.id, user.id))
}