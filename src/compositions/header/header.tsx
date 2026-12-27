"use client"

import styles from "./header.module.scss"
import {Image} from "@/components/image/image";
import logo from "@/assets/logo.png"
import {Link} from "@/components/link/link";
import {Heading} from "@/components/text/heading";
import {observer} from "mobx-react-lite";
import {HeaderRight} from "@/compositions/header/header-right";
import {Route} from "@/enums/route";
import {FlexRow} from "@/components/flex/flex-row";

export const Header = observer(() => {
    return <header className={styles.header}>
        <div className={styles.left}/>
        <div className={styles.title}>
            <Link route={Route.HOME}>
                <FlexRow>
                    <Image image={logo} alt={"Logo"} height={50} width={50}/>
                    <div className={styles.heading}>
                        <Heading level={1} text={"Mapa bizáru"} noWrap/>
                    </div>
                </FlexRow>
            </Link>
        </div>
        <div className={styles.right}>
            <HeaderRight/>
        </div>
    </header>
})