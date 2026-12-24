import {observer} from "mobx-react-lite";
import {FontSize} from "@/enums/text";
import {Text} from "@/components/text/text";
import {useSession} from "@/hooks/user-hooks";
import {Heading} from "@/components/text/heading";
import {TextBox} from "@/components/input/text-box/text-box";
import {FlexRow} from "@/components/flex/flex-row";
import {FlexGap} from "@/enums/flex";
import {FlexColumn} from "@/components/flex/flex-column";
import {Checkbox} from "@/components/input/checkbox/checkbox";
import {TextArea} from "@/components/input/textarea/text-area";
import {MapPointAddStore} from "@/compositions/pages/homepage/map-point-add/map-point-add.store";
import {Button} from "@/components/button/button";
import { ButtonType } from "@/enums/button-type";
import {FileInput} from "@/components/input/file-input/file-input";
import {useService} from "@/hooks/container-hooks";

interface Props {
    store: MapPointAddStore
}

export const MapPointAdd = observer((props: Props) => {
    const {store} = props;
    const {user} = useSession();

    return <FlexColumn gap={FlexGap.SMALL_16}>
        <Text fontSize={FontSize.XS_16}>Pro zobrazení příspěvků a informací o bizáru vyber bod na mapě.</Text>
        <FlexColumn gap={FlexGap.TINY_8}>
            <Heading text={"Přidat bizár"} level={2}/>
            {user
                ? <MapPointAddForm store={store}/>
                : <Text fontSize={FontSize.M_24}>
                    Pro přidání bizáru do mapy se (bohužel) musíš přihlásit :/
                </Text>
            }
        </FlexColumn>
    </FlexColumn>
})

const MapPointAddForm = observer((props: Props) => {
    const {store} = props;
    const fileService = useService("fileService");

    return <form>
        <FlexColumn gap={FlexGap.SMALL_16} fullWidth>
            <TextBox
                placeholder={"Název bizáru"}
                value={store.name.value || ""}
                error={store.name.errorMsg}
                required
                onValueChange={(value) => store.setName(value)}
            />
            <FlexRow gap={FlexGap.SMALL_16} fullWidth>
                <TextBox
                    placeholder={"Zeměpisná šířka"}
                    value={store.long.value || ""}
                    error={store.long.errorMsg}
                    required
                    onValueChange={(value) => store.setLong(value)}
                />
                <TextBox
                    placeholder={"Zeměpisná délka"}
                    value={store.lat.value || ""}
                    error={store.lat.errorMsg}
                    required
                    onValueChange={(value) => store.setLat(value)}
                />
            </FlexRow>
            <TextArea
                placeholder={"Popisek bizáru (origin, zdroje, trivia, ...) - podporuje Markdown"}
                value={store.description.value || ""}
                required
                onValueChange={(value) => store.setDescription(value)}
            />
            <FileInput
                text={"Náhledový obrázek"}
                onChange={(file) => file[0] && store.setFile(file[0])}
                acceptString={fileService.imageAcceptString}
                required
            />
            <Checkbox
                label={"Potvrzuji, že se na tomto místě daný bizár opravdu odehrál a informace jsou pravdivé"}
                checked={store.isChecked}
                required
                onCheck={(value) => store.setIsChecked(value)}
            />
            <Button
                onClick={() => store.submit()}
                type={ButtonType.NORMAL}
            >
                <Text fontSize={FontSize.M_24}>
                    Přidat bizár
                </Text>
            </Button>
        </FlexColumn>
    </form>
})