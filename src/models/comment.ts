import {Post} from "@/models/post";
import {Like} from "@/models/like";
import {User} from "@/models/user";

export interface Comment {
    id: number
    authorId: string
    author: User
    postId: number
    post: Post
    datePublished: Date
    content: string
    likes: Like[]
}