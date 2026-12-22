import {getService} from "@/containers/server-container";
import {User} from "@/models/user";
import {MediaFolder} from "@/enums/media-folder";
import {changeAvatarUrlByIdAction} from "@/actions/internal/media-actions";
import {MediaType} from "@/enums/media-type";

export async function afterRegistrationAction(userId: string, username: string, imageUrl: string|null) {
    const loggingService = await getService("loggingService");
    loggingService.log(`User ${username} registered`);

    const avatarUrl = await saveAvatarAndGetPath(userId, imageUrl || "");
    await changeAvatarUrlByIdAction(avatarUrl, userId);
}

async function saveAvatarAndGetPath(userId: string, imageUrl?: string) {
    const mediaService = await getService("mediaService");
    const routerService = await getService("routerService");
    const defaultUrl = User.getDefaultAvatarUrl(routerService);

    if (!imageUrl) {
        return defaultUrl;
    }

    const image = await mediaService.fetchMedia(imageUrl);

    if (!image) {
        return defaultUrl;
    }

    const path = routerService.join(MediaFolder.AVATAR, userId);
    const {relUrl} =  await mediaService.saveMedia(path, MediaType.IMAGE, image)
    return routerService.absUrl(relUrl);
}

export function generateUsernameAction(name: string) {
    const id = crypto.randomUUID().replaceAll(/[^a-z0-9]/g, "");

    const cleanName = name
        .trim()
        .normalize("NFD") // smaže diakritku
        .toLowerCase()
        .replaceAll(/[^a-z0-9_]/g, "");

    const maxNamePartLength = 14;
    const namePart = cleanName.slice(0, maxNamePartLength);
    const full = namePart + id;
    return full.slice(0, 20);
}
