import {observer} from "mobx-react-lite";
import {Modal} from "@/components/modal/modal";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";

interface Props {
    id: string
}

export const LoginModal = observer((props: Props) => {
    const {id} = props;
    
    return <Modal id={id} title={"Přihlásit se"}>
        <Button type={ButtonType.NORMAL} onClick={() => {}}>
            <Text fontSize={FontSize.M_24}>
                Přihlásit se přes Google
            </Text>
        </Button>
    </Modal>
})