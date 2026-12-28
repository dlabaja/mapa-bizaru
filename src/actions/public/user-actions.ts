"use server"

import {getDb, getService, getSession} from "@/containers/server-container";
import {forbidden, unauthorized} from "next/navigation";
import {badRequest} from "@/utils/response-utils";
import {pointLikes, pointVisited, user as userSchema} from "@/db/schema";
import {and, eq} from "drizzle-orm";

export async function likePointAction(pointId: number) {
    const user = await getSession();
    if (!user) {
        return forbidden();
    }

    const db = await getDb();
    await db.insert(pointLikes).values({
        userId: user.id,
        pointId: pointId
    })
}

export async function unlikePointAction(pointId: number) {
    const user = await getSession();
    if (!user) {
        return forbidden();
    }

    const db = await getDb();
    await db.delete(pointLikes)
        .where(and(
            eq(pointLikes.pointId, pointId),
            eq(pointLikes.userId, user.id)
        ))
}

export async function visitPointAction(pointId: number) {
    const user = await getSession();
    if (!user) {
        return forbidden();
    }

    const db = await getDb();
    await db.insert(pointVisited).values({
        userId: user.id,
        pointId: pointId
    })
}

export async function unvisitPointAction(pointId: number) {
    const user = await getSession();
    if (!user) {
        return forbidden();
    }

    const db = await getDb();
    await db.delete(pointVisited)
        .where(and(
            eq(pointVisited.pointId, pointId),
            eq(pointVisited.userId, user.id)
        ))
}

export async function changeUsernameAction(username: string, userId: string) {
    const user = await getSession();
    const db = await getDb();

    if (!user) {
        return unauthorized();
    }

    if (user.id !== userId) {
        return forbidden();
    }

    if (username.length < 6 || username.length > 20) {
        return badRequest("Invalid username length, must be between 6 and 20 chars");
    }

    await db.update(userSchema)
        .set({username: username})
        .where(eq(userSchema.id, user.id))
}

export async function removeAccountAction(userId: string) {
    const db = await getDb();
    const user = await getSession();
    const loggingService = await getService("loggingService");

    if (!user) {
        return unauthorized();
    }

    if (user.id !== userId) {
        return forbidden();
    }

    loggingService.log(`Deleting user ${user.username}`)

    await db.delete(userSchema)
        .where(eq(userSchema.id, userId))
}