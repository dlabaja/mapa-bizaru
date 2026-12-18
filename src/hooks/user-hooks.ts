import {useService} from "@/hooks/container-hooks";
import {UserSession} from "@/models/user-session";
import {BetterFetchError} from "better-auth/client";

interface SessionWithError {
    data: UserSession | null
    error: BetterFetchError | null
}

export function useSession(): SessionWithError {
    const userService = useService("userService");
    const client = userService.client;
    if (!client) {
        throw new Error("Can't use userService.client on server")
    }

    const hook = client.useSession();
    const data = hook.data;
    if (!data) {
        return {
            data: null,
            error: hook.error
        };
    }

    const user = data.user;
    const session = data.session;

    return {
        data: {
            id: user.id,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            email: user.email,
            emailVerified: user.emailVerified,
            name: user.name,
            image: user.image,
            expiresAt: session.expiresAt
        },
        error: null
    } as SessionWithError
}

