import {User} from "@/models/user";

export class ProfileStore {
    public user: User
    
    constructor(user: User) {
        this.user = user;
    }
}