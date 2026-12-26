"use server"

import {getDb, getService} from "@/containers/server-container";
import {Point} from "@/models/point";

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