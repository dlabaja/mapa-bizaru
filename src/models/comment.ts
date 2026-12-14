import {Post} from "@/models/post";
import {Like} from "@/models/like";
import {User} from "@/models/user";

export interface Comment {
    id: string
    authorId: string
    author: User
    postId: string
    post: Post
    datePublished: Date
    content: string
    likes: Like[]
}