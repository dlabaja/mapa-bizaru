import {Media} from "@/models/media";

export interface Wiki {
    id: string
    title: string
    media?: Media[]
}