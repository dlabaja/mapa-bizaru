import {getDb} from "@/containers/server-container";
import {media, point as pointSchema} from "@/db/schema";
import {Point} from "@/models/point";
import {MediaOwner} from "@/enums/media-owner";
import {MediaType} from "@/enums/media-type";

export async function addPointAction(point: Point, imageUrl: string) {
    const db = await getDb()

    const insertedPoint = await db.insert(pointSchema).values({
        lat: point.lat,
        long: point.long,
        timeAdded: point.timeAdded,
        createdBy: point.createdBy,
        name: point.name,
    });
    
    const id = Number(insertedPoint.lastInsertRowid);

    if (!id) {
        return null;
    }
    
    await db.insert(media).values({
        ownerId: id,
        mediaOwner: MediaOwner.POINT,
        src: imageUrl,
        type: MediaType.IMAGE
    })
    
    return id;
}