import {NotificationType} from "@/enums/notification-type";

export interface NotificationData<T> {
    message: string
    data?: T
}

export class NotifyService {
    private _notificationFns: Set<(type: NotificationType, data: NotificationData<unknown>) => void> = new Set();
    
    public registerNotification<T>(fn: (type: NotificationType, data: NotificationData<T>) => void) {
        // @ts-ignore
        this._notificationFns.add(fn);
    };
    
    public notify<T>(type: NotificationType, data: NotificationData<T>) {
        for (const fn of this._notificationFns) {
            fn(type, data)
        }
    }
}