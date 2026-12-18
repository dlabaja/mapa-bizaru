import {UserService} from "@/services/user-service/user-service.abstract";
import {headers} from "next/headers";
import {UserSession} from "@/models/user-session";
import {getAuth} from "@/auth/auth";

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
        
        const data = res;
        const user = data.user;
        const session = data.session;

        return {
            id: user.id,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            email: user.email,
            emailVerified: user.emailVerified,
            name: user.name,
            image: user.image,
            expiresAt: session.expiresAt
        } as UserSession
    }
}