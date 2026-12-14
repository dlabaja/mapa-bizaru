import {Point} from "@/models/point";
import {Media} from "@/models/media";
import {User} from "@/models/user";
import {Comment} from "@/models/comment";
import {Like} from "@/models/like";

export interface Post {
    id: string
    authorId: string
    author: User
    pointId: string
    point: Point
    comments: Comment[]
    likes: Like[]
    datePublished: Date
    content: string
    media: Media[]
}