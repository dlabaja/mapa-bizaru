import {LikedType} from "@/enums/liked-type";
import {User} from "@/models/user";

export interface Like {
    likedId: number
    userId: string
    user: User
    likedType: LikedType
}