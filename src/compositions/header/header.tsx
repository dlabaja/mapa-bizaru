import styles from "./header.module.scss"
import {Image} from "@/components/image/image";
import logo from "@/assets/logo.png"
import {Link} from "@/components/link/link";
import {Route} from "@/router/route";
import {Heading} from "@/components/text/heading";

export function Header() {
    return <header className={styles.header}>
        <Link route={Route.Home}>
            <div className={styles.title}>
                <Image image={logo} alt={"Logo"}/>
                <Heading level={1} text={"Mapa bizáru"}/>
            </div>
        </Link>
    </header>
}