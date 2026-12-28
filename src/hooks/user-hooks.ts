import {useService} from "@/hooks/container-hooks";
import {BetterFetchError} from "better-auth/client";
import {User} from "@/models/user";
import {useContext, useEffect} from "react";
import {UserDataContext} from "@/providers/container-provider";
import {useStore} from "@/hooks/store-hooks";
import {UserDataStore} from "@/models/store/user-data-store";

interface SessionWithError {
    user: User | null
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
            user: null,
            isPending: hook.isPending,
            error: hook.error
        };
    }

    const user = data.user;

    return {
        user: new User({
            ...user,
            username: user.name,
            avatarUrl: user.image!,
        }),
        isPending: hook.isPending,
        error: null
    } as SessionWithError
}

export function useUserData(): UserDataStore {
    const userData = useContext(UserDataContext);
    const store = useStore(() => new UserDataStore(userData))

    useEffect(() => {
        store.setUserData(userData)
    }, [store, userData]);
    
    return store;
}