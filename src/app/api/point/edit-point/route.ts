import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok} from "@/utils/response-utils";
import {editPointAction} from "@/actions/internal/point-actions";
import {editPointSchema} from "@/schemas/point-schema";
import {updatePointImagesAction} from "@/actions/internal/media-actions";

export async function POST(request: Request) {
    const user = await getSession();
    const markdownService = await getService("markdownService");
    const loggingService = await getService("loggingService");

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

    loggingService.log(`Edited point ${JSON.stringify(data)}`)

    await markdownService.addMarkdown(data.description, data.id)

    if (data.file) {
        const imgBytes = await data.file.bytes();
        await updatePointImagesAction(imgBytes, data.id)
    }
    
    return ok();
}