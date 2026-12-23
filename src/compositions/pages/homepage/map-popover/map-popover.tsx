import {observer} from "mobx-react-lite";
import {Popover} from "@/components/popover/popover";
import {RefObject} from "react";
import {Button} from "@/components/button/button";
import {useService} from "@/hooks/container-hooks";
import {ButtonType} from "@/enums/button-type";
import {useSession} from "@/hooks/user-hooks";
import {NotificationType} from "@/enums/notification-type";

interface Props {
    ref: RefObject<HTMLDivElement|null>
}

export const MapPopover = observer((props: Props) => {
    const {ref} = props;
    const notifyService = useService("notifyService");
    const session = useSession();

    return <Popover ref={ref}>
        <Button 
            onClick={() => {
                const long = parseFloat(ref.current?.dataset.long || "");
                const lat = parseFloat(ref.current?.dataset.lat || "");
                
                notifyService.notify(NotificationType.ADD_POINT, {
                    message: "",
                    data: {
                        long: long,
                        lat: lat   
                    }
                })
                ref.current!.hidePopover();
            }} 
            type={ButtonType.TRANSPARENT}
            disabled={!session.user}
        >
            Přidat bizár
        </Button>
    </Popover>
})