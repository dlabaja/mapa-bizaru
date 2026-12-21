import {Heading} from "@/components/text/heading";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {MainLayout} from "@/compositions/main-layout/main-layout";

export const PrivacyPolicyPage = () => {
    return <MainLayout>
        <Heading text={"Privacy policy"} level={2}/>
        <Text fontSize={FontSize.M_24}>
            Tahle sekce bývá na každé stránce hrozně dlouhá a nikdo ji nečte. 
            Díky tomu pak můžete někomu upsat svého prvorozeného syna do otroctví, to není moc fajn.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Pokud tuhle stránku procházíte anonymně, nevím o Vás vůbec nic. 
            Možná o Vás něco ví OpenStreetMap, ale ta je taky open source takže spíš ne.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Pokud jste se přihlásili přes Google, v databázi mám Váš email, přezdívku (vytvořenou ze jména) a profilovou fotku. 
            Přezdívku i fotku jde změnit a udělat si fake Google účet je celkem jednoduchý, pak o Vás nevím vůbec nic.
            Na profilu si můžete profil smazat, pak se smaže i z databáze.
        </Text>
        <Text fontSize={FontSize.M_24}>
            Vaše data nemám komu prodat a tuhle stránku hostuju a vyvíjím zadarmo. Můžete mi koupit Birell vpravo dole, ten má pro mě větší hodnotu než Vaše data &lt;3<br/>
        </Text>
    </MainLayout>
}