import {makeAutoObservable, runInAction} from "mobx";
import {FormValue} from "@/models/store/form/form-value";
import {FileService} from "@/services/file-service";
import {FormStore} from "@/models/store/form/form-store";
import {NotifyService} from "@/services/notify-service";
import {RouterService} from "@/services/router-service/router-service.abstract";
import {addPostSchema, editPostSchema} from "@/schemas/post-schema";
import {editPostAction} from "@/actions/public/post-actions";

interface IMapPointFormData {
    id: number | null
    pointId: number | null
    content?: string
    editMode?: boolean
}

export class MapPostFormStore {
    private readonly _id;
    private readonly _pointId;
    private readonly _formStore = new FormStore();
    private _content = new FormValue(addPostSchema.shape.content);
    private _files: File[] = [];
    private _editMode = false;
    private _fileService: FileService;
    private readonly _notifyService: NotifyService;
    private _routerService: RouterService;

    constructor(data: IMapPointFormData, fileService: FileService, notifyService: NotifyService, routerService: RouterService) {
        this._notifyService = notifyService;
        this._routerService = routerService;
        this._id = data.id || null;
        this._pointId = data.pointId;
        this._content.value = data.content || "";
        this._editMode = !!data.editMode;
        this._fileService = fileService;
        makeAutoObservable(this);
    }

    get id() {
        return this._id;
    }

    get content(): FormValue {
        return this._content;
    }

    set content(value: string | null) {
        runInAction(() => {
            this._content.value = value;
            this._formStore.formChanged = true;
        });
    }

    get files(): File[] {
        return this._files;
    }

    set files(value: File[]) {
        runInAction(() => {
            this._files = value;
            this._formStore.formChanged = true;
        });
    }

    get editMode(): boolean {
        return this._editMode;
    }

    set editMode(value: boolean) {
        this._editMode = value;
        this._formStore.formChanged = true;
    }

    get formStore(): FormStore {
        return this._formStore;
    }

    private validateAdd() {
        return [
            this.content.validate(),
            this.files
        ].every(Boolean);
    }

    private validateEdit() {
        return [
            this.content.validate(),
        ].every(Boolean);
    }

    public async submitAdd() {
        if (!this._formStore.validateForm(() => this.validateAdd())) {
            return;
        }

        await this._formStore.submitForm({
            parseResult: addPostSchema.safeParse({
                pointId: this._pointId,
                content: this._content.toString(),
                files: this.files ?? []
            }),
            action: async (data) => {
                await this._fileService.uploadData(data, "/api/post/add-post");
                this._routerService.reload();
            },
            notifyService: this._notifyService
        })
    }

    public async submitEdit() {
        if (!this._formStore.validateForm(() => this.validateEdit())) {
            return;
        }

        await this._formStore.submitForm({
            parseResult: editPostSchema.safeParse({
                postId: this._id,
                pointId: this._pointId,
                content: this._content.toString(),
                files: this.files ?? [],
            }),
            action: async (data) => {
                await editPostAction(data.postId, data.content);
            },
            notifyService: this._notifyService
        })
    }
}