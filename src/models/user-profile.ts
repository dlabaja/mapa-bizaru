import {User} from "@/models/user";

export interface UserProfile {
    id: string
    user: User
    avatarSrc: string;
    backgroundSrc: string;
    bio?: string
    instagram?: string
    facebook?: string
}