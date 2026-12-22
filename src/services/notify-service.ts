import {NotificationType} from "@/enums/notification-type";

export class NotifyService {
    private _notificationFns: Array<(type: NotificationType, message: string) => void> = [];
    
    public registerNotification(fn: (type: NotificationType, message: string) => void) {
        this._notificationFns.push(fn);
    };
    
    public notify(type: NotificationType, message: string) {
        for (const fn of this._notificationFns) {
            fn(type, message)
        }
    }
}