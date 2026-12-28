import {observer} from "mobx-react-lite";
import {Form} from "@/components/form/form";
import {TextArea} from "@/components/input/textarea/text-area";
import {FlexColumn} from "@/components/flex/flex-column";
import {Heading} from "@/components/text/heading";
import {FileInput} from "@/components/input/file-input/file-input";
import {MapPostFormStore} from "@/compositions/pages/homepage/map-post-form/map-post-form.store";
import {useService} from "@/hooks/container-hooks";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {FlexRow} from "@/components/flex/flex-row";

interface Props {
    store: MapPostFormStore
    onBackClick: () => void
    onPostEdit: (id: number | null, content: string) => void
}

export const MapPostForm = observer((props: Props) => {
    const {store, onBackClick, onPostEdit} = props;
    const fileService = useService("fileService");

    return <FlexColumn gap={FlexGap.TINY_8}>
        <FlexRow gap={FlexGap.TINY_8} justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER}
                 fullWidth>
            <Heading text={store.editMode ? "Upravit příspěvek" : "Přidat příspěvek"} level={2}/>
            <Button
                onClick={() => onBackClick()}
                type={ButtonType.ICON}
            >
                <Icon icon={IconType.BACK} width={25}/>
            </Button>
        </FlexRow>
        <Form
            onSubmit={async (e) => {
                e.preventDefault();
                if (store.editMode) {
                    await store.submitEdit();
                    onPostEdit(store.id, store.content.toString())
                } else {
                    await store.submitAdd();
                }
            }}
        >
            <TextArea
                placeholder={"Text příspěvku"}
                value={store.content.value || ""}
                required
                onValueChange={(value) => store.content = value}
            />
            {!store.editMode &&
                <FileInput
                    text={"Obrázky k příspěvku"}
                    multiple
                    required={!store.editMode}
                    onChange={(files) => store.files = files}
                    acceptString={fileService.mediaAcceptString}
                />}
            <div>
                <Button
                    type={ButtonType.NORMAL}
                    disabled={store.formStore.buttonDisabled}
                    submit
                >
                    <Text fontSize={FontSize.M_24}>
                        {store.editMode ? "Upravit příspěvek" : "Přidat příspěvek"}
                    </Text>
                </Button>
            </div>
        </Form>
    </FlexColumn>
})