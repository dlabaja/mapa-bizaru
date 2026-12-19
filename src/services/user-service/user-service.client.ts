import {authClient} from "@/auth/auth-client";
import {UserService} from "@/services/user-service/user-service.abstract";
import {User} from "@/models/user";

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

        return new User({
            ...user,
            username: user.name,
            avatarUrl: user.image!,
        })
    }
}