"use server"

import {getDb} from "@/containers/server-container";
import {Post} from "@/models/post";

export async function getPostsByPointIdAction(pointId: number) {
    const db = await getDb();

    return await db.query.post.findMany({
        where: {
            pointId: pointId
        },
        with: {
            author: true,
            comments: true,
            likes: true,
            media: true
        }
    }) as Post[]
}