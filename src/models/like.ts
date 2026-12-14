import {LikedType} from "@/enums/liked-type";
import {User} from "@/models/user";

export interface Like {
    id: string
    userId: string
    user: User
    likedType: LikedType
}