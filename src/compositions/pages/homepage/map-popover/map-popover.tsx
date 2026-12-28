import {observer} from "mobx-react-lite";
import {Popover} from "@/components/popover/popover";
import {RefObject} from "react";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {useSession} from "@/hooks/user-hooks";
import {FlexColumn} from "@/components/flex/flex-column";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import { FlexGap } from "@/enums/flex";

interface Props {
    ref: RefObject<HTMLDivElement | null>
    onClick: () => void
    onCopyLatClick: () => void
    onCopyLongClick: () => void
}

export const MapPopover = observer((props: Props) => {
    const {ref, onClick, onCopyLongClick, onCopyLatClick} = props;
    const session = useSession();

    return <Popover ref={ref}>
        <FlexColumn gap={FlexGap.SMALLEST_4}>
            <Button
                onClick={() => {
                    onClick()
                    ref.current!.hidePopover();
                }}
                type={ButtonType.TRANSPARENT}
                disabled={!session.user}
            >
                <Text fontSize={FontSize.XS_16}>
                    Přidat bizár
                </Text>
            </Button>
            <Button
                onClick={() => {
                    onCopyLongClick()
                    ref.current!.hidePopover();
                }}
                type={ButtonType.TRANSPARENT}
            >
                <Text fontSize={FontSize.XS_16}>
                    Zkopírovat zem. šířku
                </Text>
            </Button>
            <Button
                onClick={() => {
                    onCopyLatClick()
                    ref.current!.hidePopover();
                }}
                type={ButtonType.TRANSPARENT}
            >
                <Text fontSize={FontSize.XS_16}>
                    Zkopírovat zem. délku
                </Text>
            </Button>
        </FlexColumn>
    </Popover>
})