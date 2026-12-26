import {getDb} from "@/containers/server-container";
import {media as mediaSchema} from "@/db/schema";
import {and, eq} from "drizzle-orm";
import {MediaOwner} from "@/enums/media-owner";
import {MediaType} from "@/enums/media-type";

export async function addMediaAction(ownerId: number, mediaOwner: MediaOwner, src: string, type: MediaType) {
    const db = await getDb();

    const result = await db.insert(mediaSchema).values({
        ownerId: ownerId,
        mediaOwner: mediaOwner,
        src: src,
        type: type
    })

    return Number(result.lastInsertRowid);
}

export async function editMediaAction(ownerId: number, mediaOwner: MediaOwner, src: string, type: MediaType) {
    const db = await getDb();

    await db.update(mediaSchema).set({
        ownerId: ownerId,
        mediaOwner: mediaOwner,
        src: src,
        type: type
    }).where(and(
        eq(mediaSchema.ownerId, ownerId),
        eq(mediaSchema.mediaOwner, mediaOwner),
        eq(mediaSchema.src, src)
    ))
}