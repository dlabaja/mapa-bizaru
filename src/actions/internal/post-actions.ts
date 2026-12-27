import {getDb} from "@/containers/server-container";
import {post} from "@/db/schema";

export async function addPostAction(authorId: string, pointId: number, datePublished: Date, content: string) {
    const db = await getDb()

    const result = await db.insert(post).values({
        authorId: authorId,
        pointId: pointId,
        datePublished: datePublished,
        content: content
    });

    return Number(result.lastInsertRowid);
}