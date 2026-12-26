import {Modal} from "@/components/modal/modal";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {ButtonCommand} from "@/enums/button-command";
import {FlexColumn} from "@/components/flex/flex-column";
import {FlexRow} from "@/components/flex/flex-row";
import {Text} from "@/components/text/text";
import {FontSize, TextAlign} from "@/enums/text";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";

interface Props {
    id: string
    title: string
    onConfirm: () => void
    text: string
}

export const ConfirmDialog = (props: Props) => {
    const {id, title, text, onConfirm} = props;

    return <Modal id={id} title={title}>
        <FlexColumn gap={FlexGap.SMALL_16}>
            <Text fontSize={FontSize.S_18} style={{maxWidth: 400}} textAlign={TextAlign.CENTER}>
                {text}
            </Text>
            <FlexRow justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER} fullWidth>
                <Button
                    type={ButtonType.SECONDARY}
                    command={ButtonCommand.CloseModal}
                    modalId={id}
                >
                    <Text fontSize={FontSize.S_18}>
                        Zrušit
                    </Text>
                </Button>
                <Button
                    type={ButtonType.NORMAL}
                    command={ButtonCommand.CloseModal}
                    modalId={id}
                    onClick={() => {
                        onConfirm();
                    }}
                >
                    <Text fontSize={FontSize.S_18}>
                        Potvrdit
                    </Text>
                </Button>
            </FlexRow>
        </FlexColumn>
    </Modal>
}