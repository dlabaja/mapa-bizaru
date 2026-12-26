import {observer} from "mobx-react-lite";
import {Popover} from "@/components/popover/popover";
import {RefObject} from "react";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {useSession} from "@/hooks/user-hooks";

interface Props {
    ref: RefObject<HTMLDivElement|null>
    onClick: () => void
}

export const MapPopover = observer((props: Props) => {
    const {ref, onClick} = props;
    const session = useSession();

    return <Popover ref={ref}>
        <Button 
            onClick={() => {
                onClick()
                ref.current!.hidePopover();
            }} 
            type={ButtonType.TRANSPARENT}
            disabled={!session.user}
        >
            Přidat bizár
        </Button>
    </Popover>
})