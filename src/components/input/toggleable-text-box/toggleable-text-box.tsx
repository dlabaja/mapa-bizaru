import {ITextProps, Text} from "@/components/text/text";
import {useRef, useState} from "react";
import {Icon} from "@/components/icon/icon";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {IconType} from "@/enums/icon-type";
import {TextBox} from "@/components/input/text-box/text-box";
import styles from "./toggleable-text-box.module.scss";

interface Props extends Omit<ITextProps, "children"> {
    onConfirm: (text: string) => void
    displayedText: string
    height: number
}

export const ToggleableTextBox = ((props: Props) => {
    const {onConfirm, displayedText, height} = props;
    const container = useRef<HTMLDivElement>(null);
    const [inputMode, setInputMode] = useState(false);
    const [width, setWidth] = useState(0);
    const [text, setText] = useState(displayedText);
    const iconHeight = height - 6 * 2; // padding

    function onConfirmClick() {
        setWidth(container.current?.clientWidth || 0)
        const newInputMode = !inputMode;
        setInputMode(newInputMode)
        // text
        if (!newInputMode) {
            onConfirm(text)
        }
    }

    return <div className={styles.container} style={{height: height}}>
        <div style={{minWidth: width}} ref={container}>
            {inputMode
                ? <TextBox
                    defaultValue={text}
                    onValueChange={(value) => setText(value)}
                    onEnterPressed={() => onConfirmClick()}
                    focus={true}
                />
                : <Text {...props}>
                    {displayedText}
                </Text>
            }
        </div>
        <Button
            onClick={() => onConfirmClick()}
            type={ButtonType.ICON}
        >
            <Icon icon={inputMode ? IconType.CONFIRM : IconType.EDIT} width={iconHeight} height={iconHeight}/>
        </Button>
    </div>
})