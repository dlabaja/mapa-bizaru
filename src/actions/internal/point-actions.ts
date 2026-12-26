import {getDb} from "@/containers/server-container";
import {point as pointSchema} from "@/db/schema";
import {eq} from "drizzle-orm";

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
