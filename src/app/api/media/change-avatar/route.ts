import {getService, getSession} from "@/containers/server-container";
import path from "node:path";

/*export async function POST(request: Request) {
    const mediaService = await getService("mediaService");
    const session = await getSession();
    
    if (!session) {
        return notAuthorized()
    }

    try {
        const bytes = await request.bytes();
        const image = await mediaService.convertImage(bytes);
        await mediaService.saveMedia(path.join("avatar", session.userId), image)
        await changeAvatarAction(session.userId);
        
    } catch {
        return BadRequest()
    }
}*/