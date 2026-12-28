import {Point} from "@/models/point";
import {makeAutoObservable, runInAction} from "mobx";
import {likePointAction, unlikePointAction, unvisitPointAction, visitPointAction} from "@/actions/public/user-actions";
import {UserDataStore} from "@/models/store/user-data-store";

export class MapPointStore {
    private readonly _point: Point;
    private readonly _userDataStore: UserDataStore | null;
    private _likeDisabled = false;
    private _visitDisabled = false;

    constructor(point: Point, userData: UserDataStore | null) {
        this._point = point;
        this._userDataStore = userData;
        makeAutoObservable(this);
    }

    public get visited() {
        return this._userDataStore?.isVisited(this._point);
    }

    public get liked() {
        return this._userDataStore?.isLiked(this._point);
    }

    public get showSocialButtons() {
        return !!this._userDataStore;
    }

    get point(): Point {
        return this._point;
    }

    get likeDisabled(): boolean {
        return this._likeDisabled;
    }

    get visitDisabled(): boolean {
        return this._visitDisabled;
    }

    public async toggleLike() {
        await runInAction(async () => {
            if (!this._userDataStore) {
                return;
            }

            if (!this.liked === undefined) {
                return;
            }

            runInAction(() => {
                this._likeDisabled = true;
            })
            try {
                if (this.liked) {
                    await unlikePointAction(this._point.id);
                    this._userDataStore.unlike(this._point.id);
                } else {
                    await likePointAction(this._point.id);
                    this._userDataStore.like(this._point);
                }
            } finally {
                runInAction(() => {
                    this._likeDisabled = true;
                })
            }
        })
    }

    public async toggleVisit() {
            if (!this._userDataStore) {
                return;
            }

            if (!this.visited === undefined) {
                return;
            }

            runInAction(() => {
                this._visitDisabled = true;
            })
            try {
                if (this.visited) {
                    await unvisitPointAction(this._point.id);
                    this._userDataStore.unvisit(this._point.id);
                } else {
                    await visitPointAction(this._point.id);
                    this._userDataStore.visit(this._point);
                }
            } finally {
                runInAction(() => {
                    this._visitDisabled = false;
                })
            }
    }
}