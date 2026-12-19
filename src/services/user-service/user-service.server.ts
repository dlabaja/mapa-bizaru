import {UserService} from "@/services/user-service/user-service.abstract";
import {headers} from "next/headers";
import {getAuth} from "@/auth/auth";
import {User} from "@/models/user";

export class UserServiceServer extends UserService {
    public client = null;
    
    public async signIn() {
        throw new Error("Not implemented");
    }

    public async signOut() {
        throw new Error("Not implemented");
    }

    public async session() {
        // serverová validace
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
}