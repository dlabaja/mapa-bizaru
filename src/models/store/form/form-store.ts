import {NotifyService} from "@/services/notify-service";
import {NotificationType} from "@/enums/notification-type";
import {makeAutoObservable, runInAction} from "mobx";

// nemůžu z něho dědit, pak by nefungovalo makeAutoObservable :(
export class FormStore {
    private _isSending = false;
    private _formChanged = false;

    constructor() {
        makeAutoObservable(this);
    }
    
    get isSending(): boolean {
        return this._isSending;
    }

    get formChanged(): boolean {
        return this._formChanged;
    }

    set formChanged(value: boolean) {
        runInAction(() => {
            this._formChanged = value;
        })
    }
    
    get buttonDisabled() {
        return this._isSending || !this._formChanged
    }
    
    public validateForm(validator: () => any) {
        if (!this._formChanged) {
            return;
        }
        
        if (!validator()) {
            return;
        }
        
        return true;
    }
    
    public async submitForm(action: () => Promise<void>, notifyService: NotifyService) {
        try {
            runInAction(() => {
                this._isSending = true;
            })
            await action();
            notifyService.notify(NotificationType.SUCCESS, {message: "Požadavek úspěšně odeslán"});
            runInAction(() => {
                this._isSending = false;
                this._formChanged = true;
            })
        }
        catch (e) {
            notifyService.notify(NotificationType.ERROR, {message: "Chyba během zpracování požadavku"});
            console.error(e);
        }
        finally {
            runInAction(() => {
                this._isSending = false;
            });
        }
    }
}