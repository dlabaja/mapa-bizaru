import {useService} from "@/hooks/container-hooks";
import {BetterFetchError} from "better-auth/client";
import {User} from "@/models/user";

interface SessionWithError {
    data: User | null
    isPending: boolean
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
            isPending: hook.isPending,
            error: hook.error
        };
    }

    const user = data.user;

    return {
        data: new User({
            ...user,
            username: user.name,
            avatarUrl: user.image!,
        }),
        isPending: hook.isPending,
        error: null
    } as SessionWithError
}

