import {Toast} from "@/components/toast/toast";
import {useService} from "@/hooks/container-hooks";
import {useMount} from "@/hooks/lifecycle-hooks";
import {useState} from "react";
import {NotificationType} from "@/enums/notification-type";
import {IconType} from "@/enums/icon-type";
import styles from "./notify-portal.module.scss";
import { cn } from "@/utils/style-utils";

const allowedTypes = [NotificationType.SUCCESS, NotificationType.INFO, NotificationType.ERROR]

export const NotifyPortal = () => {
    const notifyService = useService("notifyService");
    const [message, setMessage] = useState("");
    const [type, setType] = useState(NotificationType.INFO);
    const [hidden, setHidden] = useState(true);
    
    useMount(() => {
        notifyService.registerNotification((type, data) => {
            if (!allowedTypes.includes(type)) {
                return
            }
            
            setMessage(data.message);
            setType(type);
            setHidden(false);
            setTimeout(() => {
                setHidden(true);
            }, 3000)
        })
    })
    
    function getIcon(type: NotificationType) {
        switch (type) {
            case NotificationType.SUCCESS:
                return IconType.CONFIRM;
            case NotificationType.ERROR:
                return IconType.ERROR;
            case NotificationType.INFO:
                return IconType.INFO;
            default:
                return IconType.INFO
        }
    }
    
    return <div className={styles.container}>
        <div className={cn(styles.toast, hidden && styles.hidden)}>
            <Toast text={message} icon={getIcon(type)}/>
        </div>
    </div>
}