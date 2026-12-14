import {MediaType} from "@/enums/media-type";
import {MediaOwner} from "@/enums/media-owner";

export interface Media {
    id: number
    ownerId: number // id postu/komentáře, ne uživatele
    mediaOwner: MediaOwner
    src: string
    type: MediaType
}