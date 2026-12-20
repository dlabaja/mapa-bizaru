import {getAuth} from "@/auth/auth";
import {User} from "@/models/user";
import {headers} from "next/headers";

export async function getSessionAction() {
    const auth = await getAuth();
    const res = await auth.api.getSession({
        headers: await headers()
    });

    if (!res) {
        return null;
    }

    const user = res.user;

    return new User({
        ...user,
        username: user.name,
        avatarUrl: user.image!,
    })
}