import styles from "./footer.module.scss";
import {Link} from "@/components/link/link";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {FooterIcon} from "@/compositions/footer/footer-icon";
import buyMeACoffee from "@/assets/icons/buy-me-a-coffee.png";
import discord from "@/assets/icons/discord.png";
import github from "@/assets/icons/github.webp";
import mrtkiblock from "@/assets/icons/mrtkiblock.png"
import {Route} from "@/router/route";

export function Footer() {
    return <footer className={styles.footer}>
        <div className={styles.links}>
            <Link route={Route.PrivacyPolicy}>Ta věc co nikdo nečte</Link>
        </div>
        <div className={styles.title}>
            <Text fontSize={FontSize.XS_16}>Vytvořil <Link route={"https://github.com/dlabaja"}>@dlabaja</Link> v roce 2026</Text>
        </div>
        <div className={styles.icons}>
            <FooterIcon image={mrtkiblock} link={"https://linktr.ee/mrtkiblock"} title={"Moje rozšíření do prohlížeče"}/>
            <FooterIcon image={buyMeACoffee} link={"https://buymeacoffee.com/dlabaja"} title={"Buy me a Birell <3"}/>
            <FooterIcon image={discord} link={"Coming soon"} title={"Diskutuj bizár!"}/>
            <FooterIcon image={github} link={"https://github.com/dlabaja/mapa-bizaru"} title={"Zdroják"}/>
        </div>
    </footer>
}