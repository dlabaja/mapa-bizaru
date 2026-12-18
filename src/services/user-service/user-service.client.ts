import {authClient} from "@/auth/auth-client";
import {UserService} from "@/services/user-service/user-service.abstract";
import {UserSession} from "@/models/user-session";

export class UserServiceClient extends UserService {
    public client = authClient;
    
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
        window.location.reload();
    }

    public async session() {
        const res = await authClient.getSession();
        const data = res.data;
        if (!data) {
            return null;
        }
        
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