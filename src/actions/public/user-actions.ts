"use server"

import {getDb, getService, getSession} from "@/containers/server-container";
import {forbidden, unauthorized} from "next/navigation";
import {badRequest} from "@/utils/response-utils";
import {pointLikes, pointVisited, user as userSchema} from "@/db/schema";
import {and, eq} from "drizzle-orm";
import {UserData} from "@/models/user-data";

export async function getUserDataAction(): Promise<UserData | null> {
    const user = await getSession();
    if (!user) {
        return null;
    }

    const db = await getDb()
    const result = await db.query.user.findFirst({
        where: {
            id: user.id
        },
        with: {
            pointVisited: {
                with: {
                    point: true,
                },
            },
            pointLikes: {
                with: {
                    point: true,
                },
            },
        },
    });

    if (!result) {
        return null;
    }

    return {
        // typesafe filter, nejdřív map a potom flat
        // https://stackoverflow.com/questions/43118692/typescript-filter-out-nulls-from-an-array
        likedPoints: result.pointLikes.flatMap(x => x.point ? [x.point] : []),
        visitedPoints: result.pointVisited.flatMap(x => x.point ? [x.point] : [])
    }
}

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