import {observer} from "mobx-react-lite";
import {Modal} from "@/components/modal/modal";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Text} from "@/components/text/text";
import {FontSize, TextAlign} from "@/enums/text";
import styles from "./login-modal.module.scss"
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {useService} from "@/hooks/container-hooks";

interface Props {
    id: string
}

export const LoginModal = observer((props: Props) => {
    const {id} = props;
    const userService = useService("userService");

    return <Modal id={id} title={"Přihlásit se"}>
        <div className={styles.container}>
            <Text fontSize={FontSize.XS_16} textAlign={TextAlign.CENTER}>
                Díky tomu můžeš přidávat nový místa a příspěvky...<br/>Určitě tvá data nezneužiju, trust me bro smth
            </Text>
            <div className={styles.buttonContainer}>
                <Button type={ButtonType.NORMAL} onClick={async () => {
                   await userService.signIn();
                }}>
                    <div className={styles.button}>
                        <Icon icon={IconType.GOOGLE} width={20}/>
                        <Text fontSize={FontSize.M_24}>
                            Přihlásit se přes Google
                        </Text>
                    </div>
                </Button>
            </div>
            <Text fontSize={FontSize.XS_16} textAlign={TextAlign.CENTER}>
                Přihlášením se zavazuješ, že ananas na pizzu patří
            </Text>
        </div>
    </Modal>
})