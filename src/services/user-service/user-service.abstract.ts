import {UserSession} from "@/models/user-session";
import {ReactAuthClient} from "better-auth/react";
import {BetterAuthClientOptions} from "better-auth";

export abstract class UserService {
    public abstract client: ReactAuthClient<BetterAuthClientOptions>|null;
    
    public abstract signIn(): Promise<void>;

    public abstract signOut(): Promise<void>;

    public abstract session(): Promise<UserSession|null>;
}