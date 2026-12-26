import {observer} from "mobx-react-lite";
import {FontSize} from "@/enums/text";
import {Text} from "@/components/text/text";
import {useSession} from "@/hooks/user-hooks";
import {Heading} from "@/components/text/heading";
import {TextBox} from "@/components/input/text-box/text-box";
import {FlexRow} from "@/components/flex/flex-row";
import {AlignItems, ElementType, FlexGap, JustifyContent} from "@/enums/flex";
import {FlexColumn} from "@/components/flex/flex-column";
import {Checkbox} from "@/components/input/checkbox/checkbox";
import {TextArea} from "@/components/input/textarea/text-area";
import {MapPointFormStore} from "@/compositions/pages/homepage/map-point-form/map-point-form.store";
import {Button} from "@/components/button/button";
import { ButtonType } from "@/enums/button-type";
import {FileInput} from "@/components/input/file-input/file-input";
import {useService} from "@/hooks/container-hooks";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";

interface Props {
    store: MapPointFormStore
    onBackClick: () => void
}

export const MapPointForm = observer((props: Props) => {
    const {store, onBackClick} = props;
    const {user} = useSession();

    return <FlexColumn gap={FlexGap.SMALL_16}>
        <Text fontSize={FontSize.XS_16}>Pro zobrazení příspěvků a informací o bizáru vyber bod na mapě.</Text>
        <FlexColumn gap={FlexGap.TINY_8} fullWidth>
            <FlexRow gap={FlexGap.TINY_8} justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER} fullWidth>
                <Heading text={store.editMode ? "Upravit bizár" : "Přidat bizár"} level={2}/>
                <Button 
                    onClick={() => onBackClick()} 
                    type={ButtonType.ICON}
                >
                    <Icon icon={IconType.BACK} width={25}/>
                </Button>
            </FlexRow>
            {user
                ? <MapPointAddForm {...props}/>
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

    return <FlexColumn gap={FlexGap.SMALL_16} element={ElementType.FORM} fullWidth>
            <TextBox
                placeholder={"Název bizáru"}
                value={store.name.value || ""}
                error={store.name.errorMsg}
                required
                onValueChange={(value) => store.name = value}
            />
            <FlexRow gap={FlexGap.SMALL_16} fullWidth>
                <TextBox
                    placeholder={"Zeměpisná šířka"}
                    value={store.long.value || ""}
                    error={store.long.errorMsg}
                    required
                    onValueChange={(value) => store.long = value}
                />
                <TextBox
                    placeholder={"Zeměpisná délka"}
                    value={store.lat.value || ""}
                    error={store.lat.errorMsg}
                    required
                    onValueChange={(value) => store.lat = value}
                />
            </FlexRow>
            <TextArea
                placeholder={"Popisek bizáru (origin, zdroje, trivia, ...) - podporuje Markdown"}
                value={store.description.value || ""}
                required
                onValueChange={(value) => store.description = value}
            />
            <FileInput
                text={"Náhledový obrázek"}
                onChange={(file) => file[0] && (store.file = file[0])}
                acceptString={fileService.imageAcceptString}
                required={!store.editMode}
            />
            {!store.editMode && <Checkbox
                label={"Potvrzuji, že se na tomto místě daný bizár opravdu odehrál a informace jsou pravdivé"}
                checked={store.isChecked}
                required
                onCheck={(value) => store.isChecked = value}
            />}
            <Button
                onClick={(e) => {
                    e.preventDefault();
                    if (store.editMode) {
                        store.submitEdit();
                    }
                    else {
                        store.submitAdd();
                    }
                }}
                type={ButtonType.NORMAL}
                submit
            >
                <Text fontSize={FontSize.M_24}>
                    {store.editMode ? "Upravit bizár" : "Přidat bizár"}
                </Text>
            </Button>
        </FlexColumn>
})