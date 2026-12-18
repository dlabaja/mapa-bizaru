import {UserSession} from "@/models/user-session";

export abstract class UserService {
    public abstract signIn(): Promise<void>;

    public abstract signOut(): Promise<void>;

    public abstract session(): Promise<UserSession|null>;
}