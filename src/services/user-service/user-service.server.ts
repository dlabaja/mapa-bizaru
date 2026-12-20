import {UserService} from "@/services/user-service/user-service.abstract";
import {getSessionAction} from "@/actions/internal/auth-actions";
import {User} from "@/models/user";

export class UserServiceServer extends UserService {
    public client = null;

    public async signIn() {
        throw new Error("Not implemented");
    }

    public async signOut() {
        throw new Error("Not implemented");
    }

    public async getSessionAsync(): Promise<User | null> {
        // serverová validace
        return await getSessionAction();
    }
}