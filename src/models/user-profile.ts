import {User} from "@/models/user";

export interface UserProfile {
    id: string
    user?: User
    backgroundSrc: string;
}