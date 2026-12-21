import {getDb} from "@/containers/server-container";
import {User} from "@/models/user";

export async function getUserByUsernameAction(username: string) {
    const db = await getDb()
    return await db.query.user.findFirst({
        with: {
            posts: true
        },
        where: {
            username: username
        }
    }) as User|null
}