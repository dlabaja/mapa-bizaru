import {getService, getSession} from "@/containers/server-container";
import {unauthorized} from "next/navigation";
import {badRequest, ok, serverError} from "@/utils/response-utils";
import {addPointAction} from "@/actions/internal/point-actions";
import {addPointSchema} from "@/schemas/point-schema";
import {updatePointImagesAction} from "@/actions/internal/media-actions";

export async function POST(request: Request) {
    const user = await getSession();
    const markdownService = await getService("markdownService");
    const loggingService = await getService("loggingService");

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
    
    loggingService.log(`Přidán point ${JSON.stringify(data)}`)

    if (!id) {
        return serverError("Can't save data");
    }

    await markdownService.addMarkdown(data.description, id)

    const imgBytes = await data.file.bytes();
    await updatePointImagesAction(imgBytes, id);
    
    return ok();
}