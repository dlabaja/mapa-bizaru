import {getDb} from "@/containers/server-container";
import {eq} from "drizzle-orm";
import {user} from "@/db/schema";
import {NextResponse} from "next/server";

export async function getFileFromRequest(request: Request) {
    const maxBytes = 500 * 1024 * 1024; // 500 MB
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
        return {
            data: null,
            response: NextResponse.json({ error: "Missing file" }, { status: 400 })
        };
    }

    if (file.size > maxBytes) {
        return {
            data: null,
            response: NextResponse.json({ error: "File too big, max size = 500 MB" }, { status: 413 })
        };
    }
    
    return {
        data: await file.bytes(),
        response: null
    };
}

export async function changeAvatarUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(user)
        .set({avatarUrl: url})
        .where(eq(user.id, userId))
}

export async function changeBackgroundUrlByIdAction(url: string, userId: string) {
    const db = await getDb();

    await db.update(user)
        .set({backgroundUrl: url})
        .where(eq(user.id, userId))
}