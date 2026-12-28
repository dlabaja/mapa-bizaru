import {Point} from "@/models/point";
import {Post} from "@/models/post";
import {makeAutoObservable, runInAction} from "mobx";
import {getMarkdownAction} from "@/actions/public/point-actions";
import {getPostsByPointIdAction} from "@/actions/public/post-actions";
import {MapPointFormStore} from "@/compositions/pages/homepage/map-point-form/map-point-form.store";
import {FileService} from "@/services/file-service";
import {IMarkdown} from "@/services/markdown-service";
import {NotifyService} from "@/services/notify-service";
import {RouterService} from "@/services/router-service/router-service.abstract";
import {MapPostFormStore} from "@/compositions/pages/homepage/map-post-form/map-post-form.store";

export enum HomepageMapStoreMode {
    VIEW,
    ADD_POINT,
    EDIT_POINT,
    ADD_POST,
    EDIT_POST
}

export class HomepageMapStore {
    private _requestId = 0;
    private _cache = new Map<number, { posts: Post[], markdown: IMarkdown | null }>();
    private _mode = HomepageMapStoreMode.VIEW;
    private _tabIndex = 0;
    private _drawerOpen = false;
    private _currentPoint: Point | null = null;
    private _currentMarkdown: IMarkdown | null = null;
    private readonly _points: Point[];
    private _pointFormStore;
    private _postFormStore;
    private _posts: Post[] | null = null;
    private _isLoading = false;

    constructor(points: Point[], fileService: FileService, notifyService: NotifyService, routerService: RouterService) {
        this._points = points;
        this._pointFormStore = new MapPointFormStore({id: null}, fileService, notifyService, routerService);
        this._postFormStore = new MapPostFormStore({id: null, pointId: null}, fileService, notifyService, routerService)
        
        // important, všechny fieldy jsou teď observable (i bez dekorátorů)
        makeAutoObservable(this);
    }

    get mode(): HomepageMapStoreMode {
        return this._mode;
    }

    set mode(value: HomepageMapStoreMode) {
        runInAction(() => {
            this._mode = value;
        })
    }

    get tabIndex(): number {
        return this._tabIndex;
    }

    set tabIndex(value: number) {
        runInAction(() => {
            this._tabIndex = value;
        })
    }

    get drawerOpen(): boolean {
        return this._drawerOpen;
    }

    set drawerOpen(value: boolean) {
        runInAction(() => {
            this._drawerOpen = value;
        })
    }

    get currentPoint(): Point | null {
        return this._currentPoint;
    }

    get currentMarkdown(): IMarkdown | null {
        return this._currentMarkdown;
    }

    get points(): Point[] {
        return this._points;
    }

    get pointFormStore() {
        return this._pointFormStore;
    }

    set pointFormStore(value) {
        runInAction(() => {
            this._pointFormStore = value;
        })
    }

    get postFormStore() {
        return this._postFormStore;
    }

    set postFormStore(value) {
        runInAction(() => {
            this._postFormStore = value;
        })
    }

    get posts(): Post[] | null {
        return this._posts;
    }

    set posts(value: Post[] | null) {
        runInAction(() => {
            this._posts = value;
        })
    }

    get isLoading(): boolean {
        return this._isLoading;
    }

    public async changePoint(point: Point) {
        if (point.id === this._currentPoint?.id) {
            return;
        }
        
        const cacheValue = this._cache.get(point.id);
        if (cacheValue) {
            runInAction(() => {
                this._currentMarkdown = cacheValue.markdown;
                this._posts = cacheValue.posts;
                this._currentPoint = point;
            });
            return;
        }

        // id requestu, pokud se to stihne změnit během fetche, data se zahoděj a fetchnou se nový
        this._requestId++;
        const requestId = this._requestId;

        try {
            this._isLoading = true;
            const [markdown, posts] = await Promise.all([
                getMarkdownAction(point.id),
                getPostsByPointIdAction(point.id)
            ])

            this._cache.set(point.id, {
                markdown: markdown || null,
                posts: posts
            })

            // přišel novej request kterej se fetchuje, na tohle srát
            if (requestId !== this._requestId) {
                return;
            }

            runInAction(() => {
                this._currentMarkdown = markdown || null;
                this._posts = posts || null;
                this._currentPoint = point;
            });
        }
        finally {
            this._isLoading = false;
        }
    }
}