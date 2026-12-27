import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok, serverError} from "@/utils/response-utils";
import {addPostSchema} from "@/schemas/post-schema";
import {addPostAction} from "@/actions/internal/post-actions";
import {addMediaAction} from "@/actions/internal/media-actions";
import {MediaOwner} from "@/enums/media-owner";
import path from "node:path";
import {MediaFolder} from "@/enums/media-folder";

export async function POST(request: Request) {
    const user = await getSession();
    const loggingService = await getService("loggingService");
    const mediaService = await getService("mediaService");
    const routerService = await getService("routerService");

    if (!user) {
        return unauthorized();
    }

    const formData = await request.formData();
    const parsed = addPostSchema.safeParse({
        pointId: formData.get("pointId"),
        content: formData.get("content"),
        files: formData.get("files"),
    });

    if (!parsed.success) {
        return badRequest(parsed.error.message);
    }
    
    const data = parsed.data;
    const id = await addPostAction(user.id, data.pointId, new Date(), data.content)
    
    loggingService.log(`Přidán point ${JSON.stringify(data)}`)

    if (!id) {
        return serverError("Can't save data");
    }

    await Promise.all(data.files.map(async (file, i) => {
        const media = await mediaService.convertMedia(file)
        if (!media) {
            return;
        }
        
        const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.POST, id.toString(), i.toString()), media.type, media.data);
        const imgUrl = routerService.absUrl(relUrl);
        
        await addMediaAction(id, MediaOwner.POST, imgUrl, media.type)
    }))
    
    return ok();
}