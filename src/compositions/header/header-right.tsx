import {observer} from "mobx-react-lite";
import {useSession} from "@/hooks/user-hooks";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {ButtonType} from "@/enums/button-type";
import {Button} from "@/components/button/button";
import {useService} from "@/hooks/container-hooks";
import styles from "./header.module.scss"
import {LoginModal} from "@/compositions/login-modal/login-modal";
import {Avatar} from "@/compositions/avatar/avatar";
import {useIsClient} from "@/hooks/is-client";

export const HeaderRight = observer(() => {
    const userService = useService("userService");
    const {data, isPending} = useSession();
    const isClient = useIsClient();
    const modalId = "login-modal";
    
    if (!isClient || isPending) {
        return <div/>
    }
    
    if (data) {
        return <div className={styles.login}>
            <Button
                type={ButtonType.TRANSPARENT}
                onClick={async () => {
                    await userService.signOut();
                }}
            >
                <Text fontSize={FontSize.M_24}>
                    Odhlásit se
                </Text>
            </Button>
            <Avatar username={data.username} src={data.avatarUrl} radius={40}/>
        </div>
    } 
    
    return <div className={styles.login}>
        <Button
            type={ButtonType.TRANSPARENT}
            onClick={() => {}}
            command={"show-modal"}
            commandFor={modalId}
        >
            <Text fontSize={FontSize.M_24}>
                Přihlásit se
            </Text>
        </Button>
        <LoginModal id={modalId}/>
    </div>
})