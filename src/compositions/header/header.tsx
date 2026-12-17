"use client"

import styles from "./header.module.scss"
import {Image} from "@/components/image/image";
import logo from "@/assets/logo.png"
import {Link} from "@/components/link/link";
import {Route} from "@/router/route";
import {Heading} from "@/components/text/heading";
import {LoginModal} from "@/compositions/login-modal/login-modal";
import {observer} from "mobx-react-lite";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {cn} from "@/utils/style-utils";

export const Header = observer(() => {
    const modalId = "login-modal";
    
    return <header className={styles.header}>
        <div className={styles.item}/>
        <div className={styles.item}>
            <Link route={Route.Home}>
                <div className={styles.title}>
                    <Image image={logo} alt={"Logo"}/>
                    <Heading level={1} text={"Mapa bizáru"} noWrap/>
                </div>
            </Link>
        </div>
        <div className={cn(styles.item, styles.login)}>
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
    </header>
})