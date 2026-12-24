import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok} from "@/utils/response-utils";
import {Point} from "@/models/point";
import {MediaFolder} from "@/enums/media-folder";
import {MediaType} from "@/enums/media-type";
import {addPointAction} from "@/actions/internal/point-actions";
import {uploadPostSchema} from "@/schemas/upload-post-schema";
import path from "node:path";

export async function POST(request: Request) {
    const user = await getSession();
    const routerService = await getService("routerService");
    const mediaService = await getService("mediaService");
    const markdownService = await getService("markdownService");

    if (!user) {
        return unauthorized();
    }

    const formData = await request.formData();
    const parsed = uploadPostSchema.safeParse({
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
    
    const imgBytes = await data.file.bytes();
    const convertedImg = await mediaService.convertImage(imgBytes, 256, 256);
    const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.POINT, user.id), MediaType.IMAGE, convertedImg);
    const imgUrl = routerService.absUrl(relUrl);
    
    const point = new Point({
        id: 0,
        ...data,
        timeAdded: new Date(),
        createdBy: user.id,
        img: null
    })
    const id = await addPointAction(point, imgUrl)

    if (id) {
        await markdownService.addMarkdown(data.description, id)
    }
    
    return ok();
}