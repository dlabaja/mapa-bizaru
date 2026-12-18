"use client"

import styles from "./header.module.scss"
import {Image} from "@/components/image/image";
import logo from "@/assets/logo.png"
import {Link} from "@/components/link/link";
import {Route} from "@/router/route";
import {Heading} from "@/components/text/heading";
import {observer} from "mobx-react-lite";
import {HeaderRight} from "@/compositions/header/header-right";

export const Header = observer(() => {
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
        <div className={styles.item}>
            <HeaderRight/>
        </div>
    </header>
})