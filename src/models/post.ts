import {Point} from "@/models/point";
import {Media} from "@/models/media";
import {User} from "@/models/user";

export interface Post {
    id: string
    authorId: string
    author: User
    pointId: string
    point: Point
    datePublished: Date
    content: string
    media: Media[]
}