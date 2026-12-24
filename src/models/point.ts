import { Media } from "@/models/media";

export interface IPoint {
    id: number
    long: number // šířka
    lat: number // výška
    timeAdded: Date
    createdBy: string
    name: string
    img: Media | null
}

export class Point {
    public id: number;
    public long: number;
    public lat: number;
    public timeAdded: Date;
    public createdBy: string
    public name: string;
    public img: Media | null;

    constructor(data: IPoint) {
        this.id = data.id;
        this.long = data.long;
        this.lat = data.lat;
        this.timeAdded = data.timeAdded;
        this.createdBy = data.createdBy;
        this.name = data.name;
        this.img = data.img;
    }
}