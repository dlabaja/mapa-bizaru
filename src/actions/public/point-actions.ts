"use server"

import {getDb, getService, getSession} from "@/containers/server-container";
import {Point} from "@/models/point";
import {forbidden, unauthorized} from "next/navigation";
import {point} from "@/db/schema";
import {eq} from "drizzle-orm";

export async function getMarkdownAction(pointId: number) {
    const markdownService = await getService("markdownService");
    return markdownService.getMarkdown(pointId)
}

export async function getPointsAction() {
    const db = await getDb();
    return await db.query.point.findMany({
        with: {
            previewImg: true,
            infoImg: true
        }
    }) as Point[]
}

export async function removePointAction(pointId: number) {
    const user = await getSession();
    const loggingService = await getService("loggingService");
    const markdownService = await getService("markdownService");

    if (!user) {
        unauthorized();
    }
    
    if (!user.admin) {
        forbidden();
    }

    loggingService.log(`Removing point ${pointId}`)
    
    const db = await getDb();
    await db.delete(point)
        .where(eq(point.id, pointId))
    
    await markdownService.removeMarkdown(pointId);
}