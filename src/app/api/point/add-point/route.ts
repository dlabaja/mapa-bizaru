import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok, serverError} from "@/utils/response-utils";
import {MediaFolder} from "@/enums/media-folder";
import {MediaType} from "@/enums/media-type";
import {addPointAction} from "@/actions/internal/point-actions";
import {addPointSchema} from "@/schemas/point-schema";
import path from "node:path";
import {addMediaAction} from "@/actions/internal/media-actions";
import {MediaOwner} from "@/enums/media-owner";

export async function POST(request: Request) {
    const user = await getSession();
    const routerService = await getService("routerService");
    const mediaService = await getService("mediaService");
    const markdownService = await getService("markdownService");

    if (!user) {
        return unauthorized();
    }

    const formData = await request.formData();
    const parsed = addPointSchema.safeParse({
        long: formData.get("long"),
        lat: formData.get("lat"),
        name: formData.get("name"),
        description: formData.get("description") ?? "",
        file: formData.get("file"),
    });

    if (!parsed.success) {
        return badRequest(parsed.error.message);
    }
    
    const data = parsed.data;
    const id = await addPointAction(data.lat, data.long, new Date(), user.id, data.name)

    if (!id) {
        return serverError("Can't save data");
    }

    await markdownService.addMarkdown(data.description, id)

    const imgBytes = await data.file.bytes();
    const convertedImg = await mediaService.convertImage(imgBytes, 256, 256, true);
    const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.POINT, id.toString()), MediaType.IMAGE, convertedImg);
    const imgUrl = routerService.absUrl(relUrl);
    await addMediaAction(id, MediaOwner.POINT, imgUrl, MediaType.IMAGE);
    
    return ok();
}