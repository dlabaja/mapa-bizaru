import {observer} from "mobx-react-lite";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {ProfileAvatar} from "@/compositions/pages/profile/profile-avatar/profile-avatar";
import {ProfileBackground} from "@/compositions/pages/profile/profile-background/profile-background";
import styles from "./profile-header.module.scss";
import {Text} from "@/components/text/text";
import {FontSize, FontWeight, TextAlign} from "@/enums/text";
import {BreakpointSwitch} from "@/components/breakpoint-switch/breakpoint-switch";
import {DeviceWidth} from "@/enums/device-width";
import {ToggleableTextBox} from "@/components/input/toggleable-text-box/toggleable-text-box";
import {FlexRow} from "@/components/flex/flex-row";
import {AlignItems} from "@/enums/flex";

interface Props {
    store: ProfileStore
}

export const ProfileHeader = observer((props: Props) => {
    const {store} = props;

    const text = (fontSizeUsername: FontSize, fontSizeSubtitle: FontSize, align: TextAlign) => {
        return <div className={styles.avatarContent}>
            <FlexRow alignItems={AlignItems.CENTER} style={{width: "fit-content"}}>
                <Text
                    fontSize={fontSizeUsername}
                    fontWeight={FontWeight.SEMIBOLD}
                >
                    @
                </Text>
                {store.canEdit
                    ? <ToggleableTextBox
                        fontSize={fontSizeUsername}
                        fontWeight={FontWeight.SEMIBOLD}
                        displayedText={store.user.username}
                        onConfirm={async (value) => await store.changeUsername(value)}
                        height={40}
                    />
                    : <Text
                        fontSize={fontSizeUsername}
                        fontWeight={FontWeight.SEMIBOLD}
                    >
                        {store.user.username}
                    </Text>
                }
            </FlexRow>
            <Text fontSize={fontSizeSubtitle} textAlign={align}>
                20 navštívených bizárů
            </Text>
        </div>
    }

    return <div className={styles.container}>
        <ProfileBackground store={store}/>
        <BreakpointSwitch
            breakpoint={DeviceWidth.TABLET}
            moreThan={
                <div className={styles.avatar}>
                    <ProfileAvatar store={store}/>
                    {text(FontSize.XL_40, FontSize.M_24, TextAlign.START)}
                </div>
            }
            lessThan={
                <div className={styles.avatarTablet}>
                    <ProfileAvatar store={store}/>
                    {text(FontSize.L_32, FontSize.S_18, TextAlign.CENTER)}
                </div>
            }
        />

    </div>
})