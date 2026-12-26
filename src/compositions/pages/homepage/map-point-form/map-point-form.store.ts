import {makeAutoObservable, runInAction} from "mobx";
import {FormValue} from "@/models/store/form/form-value";
import {FileService} from "@/services/file-service";
import {addPointSchema, editPointSchema} from "@/schemas/point-schema";
import {FormStore} from "@/models/store/form/form-store";
import {NotifyService} from "@/services/notify-service";
import {RouterService} from "@/services/router-service/router-service.abstract";

interface IMapPointFormData {
    id: number | null
    long?: string
    lat?: string
    name?: string
    description?: string
    editMode?: boolean
}

export class MapPointFormStore {
    private readonly _id;
    private readonly _formStore = new FormStore();
    private _long = new FormValue(addPointSchema.shape.long);
    private _lat = new FormValue(addPointSchema.shape.lat);
    private _name = new FormValue(addPointSchema.shape.name);
    private _description = new FormValue(addPointSchema.shape.description);
    private _isChecked = false;
    private _file: File | null = null;
    private _editMode = false;
    private _fileService: FileService;
    private readonly _notifyService: NotifyService;
    private _routerService: RouterService;

    constructor(data: IMapPointFormData, fileService: FileService, notifyService: NotifyService, routerService: RouterService) {
        this._notifyService = notifyService;
        this._routerService = routerService;
        this._id = data.id || null;
        this._long.value = data.long || "";
        this._lat.value = data.lat || "";
        this._name.value = data.name || "";
        this._description.value = data.description || "";
        this._editMode = !!data.editMode;
        this._fileService = fileService;
        makeAutoObservable(this);
    }

    get long(): FormValue {
        return this._long;
    }

    set long(value: string | null) {
        runInAction(() => {
            this._long.value = value;
            this._formStore.formChanged = true;
        });
    }

    get lat(): FormValue {
        return this._lat;
    }

    set lat(value: string | null) {
        runInAction(() => {
            this._lat.value = value;
            this._formStore.formChanged = true;
        });
    }

    get name(): FormValue {
        return this._name;
    }

    set name(value: string | null) {
        runInAction(() => {
            this._name.value = value;
            this._formStore.formChanged = true;
        });
    }

    get description(): FormValue {
        return this._description;
    }

    set description(value: string | null) {
        runInAction(() => {
            this._description.value = value;
            this._formStore.formChanged = true;
        });
    }

    get isChecked(): boolean {
        return this._isChecked;
    }

    set isChecked(value: boolean) {
        runInAction(() => {
            this._isChecked = value;
            this._formStore.formChanged = true;
        });
    }

    get file(): File | null {
        return this._file;
    }

    set file(value: File) {
        runInAction(() => {
            this._file = value;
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
        return [this.long.validate(),
            this.lat.validate(),
            this.name.validate(),
            this.description.validate(),
            this.isChecked,
            this.file].every(Boolean);
    }

    private validateEdit() {
        return [this.long.validate(),
            this.lat.validate(),
            this.name.validate(),
            this.description.validate(),
            this.isChecked].every(Boolean);
    }

    public async submitAdd() {
        if (!this._formStore.validateForm(() => this.validateAdd())) {
            return;
        }

        await this._formStore.submitForm(async () => {
            const parsed = addPointSchema.safeParse({
                long: this.long.toFloat(),
                lat: this.lat.toFloat(),
                name: this.name.toString(),
                description: this.description.toString(),
                file: this.file ?? null
            });

            if (!parsed.success) {
                return;
            }

            await this._fileService.uploadData(
                parsed.data,
                "/api/point/add-point"
            );

            this._routerService.reload();
        }, this._notifyService);
    }

    public async submitEdit() {
        if (!this._formStore.validateForm(() => this.validateEdit())) {
            return;
        }

        await this._formStore.submitForm(async () => {
            const parsed = editPointSchema.safeParse({
                id: this._id,
                long: this.long.toFloat(),
                lat: this.lat.toFloat(),
                name: this.name.toString(),
                description: this.description.toString(),
                file: this.file ?? null,
            });

            if (!parsed.success) {
                return;
            }

            await this._fileService.uploadData(
                parsed.data,
                "/api/point/edit-point"
            );

            this._routerService.reload();
        }, this._notifyService)
    }
}