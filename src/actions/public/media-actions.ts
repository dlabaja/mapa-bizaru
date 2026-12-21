"use server"

import {getSession} from "@/containers/server-container";
import {changeAvatarUrlByIdAction, changeBackgroundUrlByIdAction} from "@/actions/internal/media-actions";

export async function changeAvatarUrlAction(url: string) {
    const session = await getSession();

    if (!session) {
        return null;
    }
    
    await changeAvatarUrlByIdAction(url, session.id)
}

export async function changeBackgroundUrlAction(url: string) {
    const session = await getSession();

    if (!session) {
        return null;
    }

    await changeBackgroundUrlByIdAction(url, session.id)
}