"use server"

import {getDb, getService, getSession} from "@/containers/server-container";
import {Post} from "@/models/post";
import {unauthorized} from "next/navigation";
import {post} from "@/db/schema";
import {and, eq} from "drizzle-orm";

export async function getPostsByPointIdAction(pointId: number) {
    const db = await getDb();

    const res = await db.query.post.findMany({
        where: {
            pointId: pointId
        },
        with: {
            author: true,
            media: true
        }
    }) as Post[]
    
    return res.sort((a, b) => b.datePublished.getTime() - a.datePublished.getTime())
}

export async function editPostAction(postId: number, content: string) {
    const user = await getSession();

    if (!user) {
        unauthorized();
    }
    
    const db = await getDb()

    if (user.admin) {
        await db.update(post).set({
            content: content,
        }).where(and(
            eq(post.id, postId),
        ));
        return;
    }
    
    await db.update(post).set({
        content: content,
    }).where(and(
        eq(post.id, postId),
        eq(post.authorId, user.id)
    ));
}

export async function removePostAction(postId: number) {
    const user = await getSession();

    if (!user) {
        unauthorized();
    }
    
    const loggingService = await getService("loggingService");
    const mediaService = await getService("mediaService");

    loggingService.log(`Removing post ${postId}`)
    
    const db = await getDb();
    
    let result;
    if (user.admin) {
        result = await db.delete(post)
            .where(and(
                eq(post.id, postId),
            ))
    }
    else {
        result = await db.delete(post)
            .where(and(
                eq(post.id, postId),
                eq(post.authorId, user.id)
            ))
    }
    
    if (!result.rowsAffected) {
        return;
    }

    try {
        await mediaService.removePostDir(postId)
    }
    catch {}
}