import {getDb, getService} from "@/containers/server-container";
import {point as pointSchema} from "@/db/schema";
import {eq} from "drizzle-orm";
import path from "node:path";
import {MediaFolder} from "@/enums/media-folder";
import {MediaType} from "@/enums/media-type";
import {addMediaAction} from "@/actions/internal/media-actions";
import {MediaOwner} from "@/enums/media-owner";

export async function getPointAction(id: number) {
    const db = await getDb()

    return await db.query.point.findFirst({
        where: {
            id: id
        }
    })
}

export async function addPointAction(lat: number, long: number, timeAdded: Date, createdBy: string, name: string) {
    const db = await getDb()

    const result = await db.insert(pointSchema).values({
        lat: lat,
        long: long,
        timeAdded: timeAdded,
        createdBy: createdBy,
        name: name,
    });

    return Number(result.lastInsertRowid);
}

export async function editPointAction(id: number, lat: number, long: number, name: string) {
    const db = await getDb()

    await db.update(pointSchema).set({
        lat: lat,
        long: long,
        name: name,
    }).where(eq(pointSchema.id, id));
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

