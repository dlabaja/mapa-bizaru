import {Media} from "@/models/media";

export interface Point {
    id: number
    long: number // šířka
    lat: number // výška
    timeAdded: Date
    name: string
    img: Media|null
}