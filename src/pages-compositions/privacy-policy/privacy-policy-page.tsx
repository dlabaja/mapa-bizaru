import {Heading} from "@/components/text/heading";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import styles from "./privacy-policy-page.module.scss"

export const PrivacyPolicyPage = () => {
    return <div className={styles.container}>
        <Heading text={"Privacy policy"} level={2}/>
        <Text fontSize={FontSize.M_24}>
            Tahle sekce bývá na každé stránce hrozně dlouhá a nikdo ji nečte. Kvůli tomu pak můžete někomu upsat svého prvorozeného syna do otroctví, to není moc fajn.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Pokud tuhle stránku procházíte anonymně, nevím o Vás vůbec nic. 
            Možná o Vás něco ví OpenStreetMap, ale ta je taky open source takže spíš ne.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Pokud jste se přihlásili přes Google, v databázi mám Váš email, přezdívku (nebo jméno) a profilovou fotku.
            Udělat si fake Google účet je celkem jednoduchý, pak o Vás nevím vůbec nic.
            Na profilu si můžete profil smazat, pak se smaže i z databáze.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Vaše data nemám komu prodat a tuhle stránku hostuju a vyvíjím zadarmo. Můžete mi koupit Birell vpravo dole, ten má větší hodnotu než Váš email &lt;3<br/>
        </Text>
    </div>
}