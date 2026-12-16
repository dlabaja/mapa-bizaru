import {Point} from "@/models/point";
import {Media} from "@/models/media";
import {User} from "@/models/user";
import {Comment} from "@/models/comment";
import {Like} from "@/models/like";

export interface Post {
    id: number
    authorId: string
    author?: User
    pointId: number
    point?: Point
    comments?: Comment[]
    likes?: Like[]
    datePublished: Date
    content: string
    media?: Media[]
}