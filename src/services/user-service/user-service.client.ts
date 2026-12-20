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

    public async getSessionAsync(): Promise<User | null> {
        throw new Error("Not implemented, use the useSession hook instead");
    }
}