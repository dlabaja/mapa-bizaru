import {authClient} from "@/auth/auth-client";
import {UserService} from "@/services/user-service/user-service.abstract";
import {auth} from "@/auth/auth";
import {headers} from "next/headers";
import {UserSession} from "@/models/user-session";

export class UserServiceServer extends UserService {
    public async signIn() {
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
            errorCallbackURL: "/error"
        });
    }

    public async signOut() {
        await authClient.signOut({
            callbackURL: "/",
        });
    }

    public async session() {
        // serverová validace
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