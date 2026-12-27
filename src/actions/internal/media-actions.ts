import {getDb, getService} from "@/containers/server-container";
import {media as mediaSchema} from "@/db/schema";
import {and, eq} from "drizzle-orm";
import {MediaOwner} from "@/enums/media-owner";
import {MediaType} from "@/enums/media-type";
import path from "node:path";
import {MediaFolder} from "@/enums/media-folder";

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

export async function updatePointImagesAction(bytes: Uint8Array<ArrayBuffer>, id: number) {
    const mediaService = await getService("mediaService");
    const routerService = await getService("routerService");

    {
        const previewImg = await mediaService.convertImage(bytes, 256, 256, true);
        const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.POINT, id.toString()), MediaType.IMAGE, previewImg);
        const imgUrl = routerService.absUrl(relUrl);
        await addMediaAction(id, MediaOwner.POINT, imgUrl, MediaType.IMAGE);
    }

    {
        const infoImg = await mediaService.convertImage(bytes, 600, 200)
        const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.POINT_INFO, id.toString()), MediaType.IMAGE, infoImg);
        const imgUrl = routerService.absUrl(relUrl);
        await addMediaAction(id, MediaOwner.POINT_INFO, imgUrl, MediaType.IMAGE);
    }
}