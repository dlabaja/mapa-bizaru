import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok} from "@/utils/response-utils";
import {MediaFolder} from "@/enums/media-folder";
import {MediaType} from "@/enums/media-type";
import {editPointAction} from "@/actions/internal/point-actions";
import path from "node:path";
import {editPointSchema} from "@/schemas/point-schema";

export async function POST(request: Request) {
    const user = await getSession();
    const mediaService = await getService("mediaService");
    const markdownService = await getService("markdownService");

    if (!user) {
        return unauthorized();
    }

    const formData = await request.formData();
    const parsed = editPointSchema.safeParse({
        id: formData.get("id"),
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
    
    await editPointAction(data.id, data.lat, data.long, data.name)

    await markdownService.addMarkdown(data.description, data.id)

    if (data.file) {
        const imgBytes = await data.file.bytes();
        const convertedImg = await mediaService.convertImage(imgBytes, 256, 256, true);
        await mediaService.saveMedia(path.join(MediaFolder.POINT, data.id.toString()), MediaType.IMAGE, convertedImg);
    }
    
    return ok();
}