import {User} from "@/models/user";
import {AuthClient} from "@/auth/auth-client";

export abstract class UserService {
    public abstract client: AuthClient | null;

    public abstract signIn(): Promise<void>;

    public abstract signOut(): Promise<void>;

    // kvůli serveru
    public abstract getSessionAsync(): Promise<User | null>;
}