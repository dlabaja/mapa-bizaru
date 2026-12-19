import {Point} from "@/models/point";
import {Media} from "@/models/media";
import {User} from "@/models/user";

export interface Post {
    id: number
    authorId: string
    author?: User
    pointId: number
    point?: Point
    datePublished: Date
    content: string
    media?: Media[]
}