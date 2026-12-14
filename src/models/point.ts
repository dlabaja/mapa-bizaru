import {Media} from "@/models/media";

export interface Point {
    id: string
    long: number // šířka
    lat: number // výška
    timeAdded: Date
    name: string
    description: string
    media: Media
}