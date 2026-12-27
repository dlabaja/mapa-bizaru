import {NotifyService} from "@/services/notify-service";
import {NotificationType} from "@/enums/notification-type";
import {makeAutoObservable, runInAction} from "mobx";
import {ZodSafeParseResult} from "zod";

interface ISubmitForm<T> {
    parseResult: ZodSafeParseResult<T>
    action: (data: T) => Promise<void>
    notifyService: NotifyService
}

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
    
    public async submitForm<T>(props: ISubmitForm<T>) {
        const {parseResult, notifyService, action} = props;
        
        try {
            runInAction(() => {
                this._isSending = true;
            })
            
            if (!parseResult.success) {
                notifyService.notify(NotificationType.ERROR, {
                    message: parseResult.error?.issues[0]?.message || "Chyba ve formuláři"
                })
                return;
            }
            
            await action(parseResult.data);
            
            notifyService.notify(NotificationType.SUCCESS, {message: "Požadavek úspěšně odeslán"});
            runInAction(() => {
                this._isSending = false;
                this._formChanged = false;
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