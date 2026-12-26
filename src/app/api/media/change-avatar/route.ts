import {getService, getSession} from "@/containers/server-container";
import path from "node:path";
import {unauthorized} from "next/navigation";
import {ok, serverError} from "@/utils/response-utils";
import {MediaType} from "@/enums/media-type";
import {MediaFolder} from "@/enums/media-folder";
import {getFileFromRequest} from "@/utils/request-utils";
import {changeAvatarUrlByIdAction} from "@/actions/internal/user-actions";

export async function POST(request: Request) {
    const mediaService = await getService("mediaService");
    const routerService = await getService("routerService");
    const user = await getSession();

    if (!user) {
        return unauthorized()
    }

    const {data, response} = await getFileFromRequest(request);

    if (!data) {
        return response;
    }

    try {
        const image = await mediaService.convertImage(data);
        const {relUrl} = await mediaService.saveMedia(path.join(MediaFolder.AVATAR, user.id), MediaType.IMAGE, image)
        await changeAvatarUrlByIdAction(routerService.absUrl(relUrl), user.id)
    } catch {
        return serverError("cannot save media")
    }
    
    return ok();
}