import styles from "./button.module.scss"
import {ReactNode} from "react";
import {ButtonType} from "@/enums/button-type";
import {cn} from "@/utils/style-utils";

interface Props {
    onClick: () => void
    type: ButtonType
    fullWidth?: boolean
    command?: string
    commandFor?: string
    children: ReactNode
}

export function Button(props: Props) {
    const {onClick, type, children, fullWidth, command, commandFor} = props;

    const getType = (type: ButtonType) => {
        switch (type) {
            case ButtonType.NORMAL:
                return styles.normal;
            case ButtonType.TRANSPARENT:
                return styles.transparent;
            case ButtonType.ICON:
                return styles.icon
        }
    }
    
    return <button
        className={cn(
            styles.button,  
            getType(type),
            fullWidth && styles.fullWidth)}
        onClick={() => onClick()}
        command={command}
        commandfor={commandFor}
    >
        {children}
    </button>
}