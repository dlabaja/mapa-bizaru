import {Point} from "@/models/point";
import {User} from "@/models/user";

export interface PointVisited {
    pointId: number
    point?: Point
    userId: string
    user?: User
}